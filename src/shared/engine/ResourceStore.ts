export class ResourceStore {
  #cache = new Map<string, HTMLImageElement>();
  #loading = new Map<string, Promise<HTMLImageElement>>();

  get(src: string): HTMLImageElement | undefined {
    return this.#cache.get(src);
  }

  load(src: string): Promise<HTMLImageElement> {
    const cached = this.#cache.get(src);
    if (cached) return Promise.resolve(cached);

    const inflight = this.#loading.get(src);
    if (inflight) return inflight;

    const p = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.#cache.set(src, img);
        this.#loading.delete(src);
        resolve(img);
      };
      img.onerror = () => {
        this.#loading.delete(src);
        reject(new Error(`Failed to load image: ${src}`));
      };
      img.src = src;
    });

    this.#loading.set(src, p);
    return p;
  }

  clear(): void {
    this.#cache.clear();
    this.#loading.clear();
  }
}
