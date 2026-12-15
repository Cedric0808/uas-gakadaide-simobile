import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Cart } from '../cart';
import { Product } from '../product';
import { Transaction } from '../transaction';

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  cartItems: any[] = [];

  quantityPurchased: number[] = [];

  message: string = '';

  loading: boolean = false;
  apiError: string = '';

  constructor(
    private cart: Cart,
    private product: Product,
    private transaction: Transaction,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit() {
    this.cart = new Cart()
    this.refreshData();
  }

  ionViewWillEnter() {
    this.message = '';
    this.cart = new Cart()
    this.refreshData()
    this.cdr.markForCheck()
  }

  refreshData() {
    this.cartItems = this.cart.cartItems;
    this.quantityPurchased = this.cart.quantityPurchased;
  }

  getTotal(): number {
    return this.cart.getTotal();
  }

  confirmTransaction() {
    if (this.loading || this.cartItems.length == 0) {
      return;
    }

    this.loading = true;
    this.apiError = '';
    this.message = '';

    var total: number = this.cart.getTotal();

    this.transaction
      .checkout(this.cartItems, this.quantityPurchased, total)
      .subscribe({
        next: (response: any) => {
          this.loading = false;

          if (response.result === 'success') {
            this.cart.clearCart();

            this.message = 'Transaksi berhasil dikonfirmasi';
          } else {
            this.apiError = response.message || 'Gagal menyimpan transaksi';
          }

          this.cdr.markForCheck();
        },
        error: () => {
          this.loading = false;

          this.apiError =
            'Status transaksi belum dapat dipastikan. ' +
            'Periksa riwayat transaksi sebelum mencoba kembali.';

          this.cdr.markForCheck();
        },
      });
  }
}
