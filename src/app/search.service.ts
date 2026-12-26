import { Injectable } from '@angular/core';

export interface Item {
  name: string;
  description: string;
  price: string;
  location: string;
  pros: string;
  cons: string;
  image?: string;
  category: string;
}

declare global {
  interface Window { env: { apiKey: string; model: string } }
}

const PROMPT = `Return JSON {"items":[...]} with the top 5 things related to the user's search.
Each item: name, description (max 25 words), price (approximate, with currency, or "N/A"),
location (or "N/A"), pros (what people usually like), cons (common complaints).category (general product type as a Wikipedia article title, e.g. "Baby monitor"),
Do not invent quotes, ratings or URLs.`;

@Injectable({ providedIn: 'root' })
export class SearchService {
  async search(query: string): Promise<Item[]> {
    const { apiKey, model } = window.env;
    if (!apiKey) throw new Error('Add OPENAI_API_KEY to the .env file and restart.');

    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        response_format: { type: 'json_object' },
        messages: [{ role: 'system', content: PROMPT }, { role: 'user', content: query }],
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message ?? 'OpenAI request failed');
    const items = JSON.parse(data.choices[0].message.content).items;
    if (!Array.isArray(items)) throw new Error('Unexpected AI response. Please try again.');
    return items.slice(0, 5);
  }

  // Free public Wikipedia API, no key needed. Returns a real photo when one exists.
  async image(name: string): Promise<string | undefined> {
    const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*' +
      '&generator=search&gsrlimit=1&prop=pageimages&pithumbsize=500&gsrsearch=' + encodeURIComponent(name);
    try {
      const data = await (await fetch(url)).json();
      return (Object.values(data.query?.pages ?? {})[0] as any)?.thumbnail?.source;
    } catch {
      return undefined;
    }
  }
}
