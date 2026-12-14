import { Component, OnInit, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { Product } from '../product';
import { Dexieservice } from '../dexieservice';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit, OnDestroy {
  products: any[] = [];

  searchText: string = '';

  loading: boolean = false;
  error: string = '';

  usingCache: boolean = false;

  timerSubscription: Subscription | undefined;
  onlineTimerSubscription: Subscription | undefined;

  backOnline: boolean = false;

  loggedIn: boolean = false

  constructor(
    private product: Product,
    private cdr: ChangeDetectorRef,
    private dex: Dexieservice,
  ) { }

  ngOnInit() {  }

  ngOnDestroy() {
    this.timerSubscription?.unsubscribe();
    this.onlineTimerSubscription?.unsubscribe();
  }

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

  startTimer() {
    this.timerSubscription?.unsubscribe();

    this.timerSubscription = interval(5000).subscribe(() => {
      this.loadProducts();
    });
  }

  startOnlineTimer() {
    this.onlineTimerSubscription?.unsubscribe();

    this.onlineTimerSubscription = interval(3000).subscribe(() => {
      this.backOnline = false;
      this.onlineTimerSubscription?.unsubscribe();
      this.cdr.markForCheck();
    });
  }

  ionViewWillEnter() {    
    this.loggedIn = localStorage.getItem("app_fullname") ? true : false;
    this.cdr.markForCheck()
    this.loadProducts();
    this.startTimer();
  }

  ionViewWillLeave() {
    this.timerSubscription?.unsubscribe();
    this.onlineTimerSubscription?.unsubscribe();
  }

  loadProducts() {
    if (this.loading) {
      return;
    }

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

        if (this.usingCache) {
          this.usingCache = false;
          this.backOnline = true;
          this.startOnlineTimer();
        }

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
