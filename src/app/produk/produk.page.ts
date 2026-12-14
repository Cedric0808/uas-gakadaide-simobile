import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product } from '../product';
import { Dexieservice } from '../dexieservice';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit {
  products: any[] = [];

  searchText: string = '';

  loading: boolean = false;
  error: string = '';

  usingCache: boolean = false;

  constructor(
    private product: Product,
    private cdr: ChangeDetectorRef,
    private dex: Dexieservice,
  ) { }

  ngOnInit() { }

  async loadCachedProducts() {
    try {
      const cachedProducts = await this.dex.getCachedProducts();

      if (cachedProducts != null) {
        this.product.setProducts(cachedProducts);
        this.products = this.product.products;

        this.usingCache = true;
        this.error = '';
      } else {
        this.product.setProducts([]);
        this.products = this.product.products;

        this.usingCache = false;
        this.error = 'Tidak ada data produk yang tersimpan';
      }
    } catch (error) {
      this.usingCache = false;
      this.error = 'Gagal membaca data produk dari IndexedDB';
    }

    this.loading = false;
    this.cdr.markForCheck();
  }



  ionViewWillEnter() {
    if (this.loading) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.usingCache = false;

    this.product.productList().subscribe({
      next: async (data) => {
        this.product.setProducts(data);
        this.products = this.product.products;

        try {
          await this.dex.saveProducts(this.products);
        } catch (error) {
          this.error =
            'Data produk berhasil dimuat, tetapi gagal disimpan ke cache';
        }

        this.loading = false;
        this.cdr.markForCheck();
      },
      error: async () => {
        await this.loadCachedProducts();
      },
    });
  }

  isProductMatch(productName: string): boolean {
    if (this.searchText == '') {
      return true;
    }

    if (this.searchText.length > productName.length) {
      return false;
    }

    for (
      var i: number = 0;
      i <= productName.length - this.searchText.length;
      i++
    ) {
      var same: boolean = true;

      for (var j: number = 0; j < this.searchText.length; j++) {
        if (productName[i + j] != this.searchText[j]) {
          same = false;
          break;
        }
      }

      if (same) {
        return true;
      }
    }

    return false;
  }
}
