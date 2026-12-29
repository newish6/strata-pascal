import React, { useState, useRef, useEffect } from 'react';
import { streamChat, getHealth, loadModel, listModels } from '../lib/engine';

interface Message { role: 'user' | 'assistant' | 'system'; content: string; }

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modelOptions, setModelOptions] = useState<{ name: string; id: string }[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>('');
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // load model list on mount
    listModels().then(list => {
      const opts = list.map((m: any) => ({ name: m.id || m.name, id: m.id || m.name }));
      setModelOptions(opts);
      if (opts.length) setSelectedModel(opts[0].id);
    }).catch(() => {});
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    const abort = new AbortController();
    abortRef.current = abort;
    const assistantMsg: Message = { role: 'assistant', content: '' };
    setMessages(prev => [...prev, assistantMsg]);
    try {
      await streamChat(messages.concat(userMsg), { model: selectedModel, stream: true }, (delta) => {
        setMessages(prev => {
          const last = prev[prev.length - 1];
          if (last && last.role === 'assistant') {
            const updated = { ...last, content: last.content + delta };
            return [...prev.slice(0, -1), updated];
          }
          return prev;
        });
      }, abort.signal);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const stop = () => {
    abortRef.current?.abort();
    setLoading(false);
  };

  const applySettings = async () => {
    const ctx = parseInt((document.getElementById('ctx') as HTMLInputElement)?.value || '4096');
    const kv = (document.getElementById('kv') as HTMLSelectElement)?.value || 'q8';
    await loadModel({ model: selectedModel, ctx, kv });
    // refresh health
    getHealth();
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto">
      <div className="flex gap-2 mb-2">
        <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)} className="border border-line bg-bg px-2 py-1">
          {modelOptions.map(o => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <input id="ctx" type="number" defaultValue={4096} className="border border-line px-2 py-1 w-24" placeholder="ctx" />
        <select id="kv" defaultValue="q8" className="border border-line bg-bg px-2 py-1">
          <option value="q8">q8</option>
          <option value="t3">turbo3</option>
          <option value="f16">f16</option>
        </select>
        <button onClick={applySettings} className="px-3 py-1 bg-brass text-bg rounded">Применить</button>
      </div>
      <div className="flex-1 overflow-y-auto mb-2 p-2 border border-line rounded bg-surface whitespace-pre-wrap" style={{ whiteSpace: 'pre-wrap' }}>
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 ${msg.role === 'assistant' ? 'text-fg' : 'text-brass'}`}>
            <strong>{msg.role}:</strong> {msg.content}
          </div>
        ))}
        {loading && <div className="text-muted">генерирую...</div>}
      </div>
      <div className="flex gap-2">
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={2} className="flex-1 border border-line bg-bg p-2" placeholder="Введите сообщение..." />
        <button onClick={sendMessage} disabled={loading || !input.trim()} className="px-3 py-1 bg-brass text-bg rounded">Отправить</button>
        {loading && <button onClick={stop} className="px-3 py-1 bg-surface text-muted rounded">Stop</button>}
      </div>
    </div>
  );
}
