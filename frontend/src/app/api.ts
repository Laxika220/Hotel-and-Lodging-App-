export interface InventoryItem {
  id: number | null;
  name: string;
  quantity: number;
  price: number;
  category: string;
}

const BASE = '';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

async function requestText(url: string): Promise<string> {
  const res = await fetch(`${BASE}${url}`);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.text();
}

export const api = {
  inventory: {
    getAll: () => request<InventoryItem[]>('/api/inventory'),
    getById: (id: number) => request<InventoryItem>(`/api/inventory/${id}`),
    create: (item: Omit<InventoryItem, 'id'>) =>
      request<InventoryItem>('/api/inventory', {
        method: 'POST',
        body: JSON.stringify(item),
      }),
    update: (id: number, item: Omit<InventoryItem, 'id'>) =>
      request<InventoryItem>(`/api/inventory/${id}`, {
        method: 'PUT',
        body: JSON.stringify(item),
      }),
    delete: (id: number) =>
      request<void>(`/api/inventory/${id}`, { method: 'DELETE' }),
  },
  ai: {
    analyze: () => requestText('/api/ai/analyze'),
    chat: (question: string, history: { role: string; content: string }[]) =>
      request<{ answer: string }>('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ question, history }),
      }),
  },
};
