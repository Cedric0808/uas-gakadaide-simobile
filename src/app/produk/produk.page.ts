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

  constructor(
    private product: Product,
    private cdr: ChangeDetectorRef,
    private dex: Dexieservice,
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.loading = true;
    this.error = '';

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
      error: () => {
        this.error = 'Gagal mengambil data produk';
        this.loading = false;
        this.cdr.markForCheck();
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
