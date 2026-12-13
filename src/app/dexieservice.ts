import { Injectable } from '@angular/core';
import Dexie from 'dexie';

export interface CachedProduct {
  id: number;
  name: string;
  category: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  image: string;
}

export interface ProductCache {
  id: number;
  products: CachedProduct[];
}

@Injectable({
  providedIn: 'root',
})
export class Dexieservice extends Dexie {
  productCache: Dexie.Table<ProductCache, number>;

  constructor() {
    super('SimobileDatabase');

    this.version(1).stores({
      productCache: 'id',
    });

    this.productCache = this.table('productCache');
  }

  async saveProducts(products: CachedProduct[]): Promise<void> {
    const existing = await this.productCache.get(1);

    if (existing) {
      await this.productCache.update(1, { products: products });
    } else {
      await this.productCache.add({
        id: 1,
        products: products,
      });
    }
  }

  async getCachedProducts(): Promise<CachedProduct[] | null> {
    const data = await this.productCache.get(1);

    if (data) {
      return data.products;
    }

    return null;
  }
}

