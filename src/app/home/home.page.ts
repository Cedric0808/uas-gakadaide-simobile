import { Component, ChangeDetectorRef } from '@angular/core';
import { Product } from '../product';
import { Transaction } from '../transaction';
import { Login } from '../login';
import { AnimationController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  loading: boolean = false;
  error: string = '';

  constructor(
    private product: Product,
    private transaction: Transaction,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef,
    private loginservice: Login
  ) {
    this.username = localStorage.getItem("app_username") ?? ''
    this.fullname = localStorage.getItem("app_fullname") ?? ''
    this.cdr.markForCheck()
  }

  productCount: Number = 0;

  transactionCount: Number = 0;

  todayRevenue: Number = 0;

  bestSellingProduct: string = 'Belum ada';

  id_toko = ""
  username = ""
  password = ""
  fullname = ""
  nama_cabang = ""
  lat = ""
  lng = ""

  login() {
    this.loginservice.login(this.username, this.password).subscribe(
      (response: any) => {
        if (response.result == 'success') {
          alert("success")
          this.id_toko = response.id
          this.fullname = response.fullname
          this.nama_cabang = response.nama_cabang
          this.lat = response.lat
          this.lng = response.lng

          localStorage.setItem("app_id_toko", this.id_toko)
          localStorage.setItem("app_username", this.username)
          localStorage.setItem("app_fullname", this.fullname)
          localStorage.setItem("app_nama_cabang", this.nama_cabang)
          localStorage.setItem("app_lat", this.lat)
          localStorage.setItem("app_lng", this.lng)
          this.cdr.markForCheck();
        }
        else if (response.result == 'failed') {
          alert("login failed")
        }
      });
  }

  refreshData() {
    if (this.loading) {
      return;
    }

    this.loading = true;
    this.error = '';

    this.product.productList().subscribe({
      next: (data) => {
        this.product.setProducts(data);
        this.productCount = this.product.getProductCount();

        this.transaction.transactionList().subscribe({
          next: (data) => {
            this.transaction.setTransactions(data);

            this.transactionCount = this.transaction.getTodayTransactionCount();

            this.todayRevenue = this.transaction.getTodayRevenue();

            this.bestSellingProduct = this.transaction.getBestSellingProduct();

            this.loading = false;
            this.cdr.markForCheck();
          },
          error: () => {
            this.error = 'Gagal mengambil data transaksi';
            this.loading = false;
            this.cdr.markForCheck();
          },
        });
      },
      error: () => {
        this.error = 'Gagal mengambil data produk';
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }

  ionViewWillEnter() {    
    this.username = localStorage.getItem("app_username") ?? ''
    this.fullname = localStorage.getItem("app_fullname") ?? ''
    this.cdr.markForCheck()
    this.refreshData();
  }

  fadeInDashboard() {
    const dashboardElement = document.querySelector(
      '#dashboardAnimation',
    ) as HTMLElement;

    if (dashboardElement != null) {
      const animation = this.animationCtrl
        .create()
        .addElement(dashboardElement)
        .duration(1000)
        .iterations(1)
        .keyframes([
          {
            offset: 0,
            opacity: '0',
          },
          {
            offset: 0.5,
            opacity: '0.5',
          },
          {
            offset: 1,
            opacity: '1',
          },
        ]);

      animation.play();
    }
  }

  ionViewDidEnter() {
    this.fadeInDashboard();
  }
}
