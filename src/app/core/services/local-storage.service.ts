import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  public getItem<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try {
      return this.parseData<T>(raw);
    } catch {
      return fallback;
    }
  }

  public setItem<T>(key: string, value: T): void {
    const data = this.strinjifyData<T>(value);
    localStorage.setItem(key, data);
  }

  public remove(key: string): void {
    localStorage.removeItem(key);
  }

  private strinjifyData<T>(data: T): string {
    return JSON.stringify(data);
  }

  private parseData<T>(data: string): T {
    return JSON.parse(data) as T;
  }
}
