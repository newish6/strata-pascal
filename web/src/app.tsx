import React, { useState, useEffect } from 'react';
import Chat from './components/chat';
import { Workbench } from './components/pascal/workbench';

export default function App() {
  const [active, setActive] = useState<'chat' | 'sim'>('chat');
  const [engineStatus, setEngineStatus] = useState<{ status: string; model?: string; ctx?: number } | null>(null);

  useEffect(() => {
    async function poll() {
      try {
        const res = await fetch('/health');
        if (res.ok) {
          const data = await res.json();
          setEngineStatus(data);
        }
      } catch (e) {
        setEngineStatus(null);
      }
      setTimeout(poll, 3000);
    }
    poll();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-fg flex flex-col">
      <header className="border-b border-line py-4 px-6 flex justify-between items-center">
        <h1 className="font-mono text-2xl">Strata-Pascal</h1>
        <div className="flex gap-4 items-center">
          <div className="text-sm">
            {engineStatus ? `${engineStatus.status} ${engineStatus.model ?? ''}` : 'Engine offline'}
          </div>
          <button
            className={`px-3 py-1 rounded ${active === 'chat' ? 'bg-brass text-bg' : 'bg-surface'}`}
            onClick={() => setActive('chat')}
          >
            Чат
          </button>
          <button
            className={`px-3 py-1 rounded ${active === 'sim' ? 'bg-brass text-bg' : 'bg-surface'}`}
            onClick={() => setActive('sim')}
          >
            Симулятор
          </button>
        </div>
      </header>
      <main className="flex-1 p-4">
        {active === 'chat' && <Chat />}
        {active === 'sim' && <Workbench />}
      </main>
      <footer className="border-t border-line py-2 text-center text-xs">
        Based on RustingStrata by Vasyl Trefilov
      </footer>
    </div>
  );
}
