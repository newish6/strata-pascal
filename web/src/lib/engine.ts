export interface HealthInfo {
  status: string;
  model?: string;
  max_context?: number;
  waiting?: boolean;
  slots?: number;
}

export async function getHealth(): Promise<HealthInfo | null> {
  try {
    const res = await fetch('/health');
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function listModels(): Promise<any[]> {
  const res = await fetch('/v1/models');
  if (!res.ok) throw new Error('Failed to fetch models');
  const data = await res.json();
  return data.data ?? [];
}

export async function loadModel(body: any): Promise<any> {
  const res = await fetch('/api/load', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error('Load model failed');
  return await res.json();
}

export async function streamChat(messages: any[], params: any, onDelta: (delta: string) => void, signal?: AbortSignal): Promise<void> {
  const resp = await fetch('/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...params, messages, stream: true, stream_options: { include_usage: true } }),
    signal,
  });
  if (!resp.body) throw new Error('No stream');
  const reader = resp.body.getReader();
  const decoder = new TextDecoder('utf-8');
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    for (const line of chunk.split('\n')) {
      if (line.startsWith('data:')) {
        const data = line.slice(5).trim();
        if (data === '[DONE]') return;
        try {
          const obj = JSON.parse(data);
          if (obj.choices && obj.choices[0] && obj.choices[0].delta && obj.choices[0].delta.content) {
            onDelta(obj.choices[0].delta.content);
          }
        } catch {}
      }
    }
  }
}
