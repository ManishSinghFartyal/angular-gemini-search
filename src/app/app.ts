import { Component, inject, signal } from '@angular/core';
import { Item, SearchService } from './search.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private api = inject(SearchService);
  items = signal<Item[]>([]);
  loading = signal(false);
  error = signal('');

  async search(text: string) {
    const query = text.trim();
    if (!query || this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    this.items.set([]);
    try {
      const items = await this.api.search(query);
      this.items.set(items); // show text first
      const withImages = await Promise.all(
        items.map(async (i) => ({ ...i, image: await this.api.image(i.category || i.name) })));
      this.items.set(withImages);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      this.loading.set(false);
    }
  }

  link(base: string, name: string) {
    return base + encodeURIComponent(name);
  }
}
