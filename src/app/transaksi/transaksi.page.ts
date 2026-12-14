import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Transaction, TransactionData } from '../transaction';

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage implements OnInit {
  transactions: TransactionData[] = [];
  loading: boolean = false;
  apiError: string = '';

  loggedIn: boolean = false

  constructor(
    private transaction: Transaction,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {    
    this.loggedIn = localStorage.getItem("app_fullname") ? true : false;
    this.cdr.markForCheck()
    this.refreshData();
  }

  refreshData() {
    this.loading = true;
    this.apiError = '';

    this.transaction.transactionList().subscribe({
      next: (data) => {
        this.transaction.setTransactions(data);
        this.transactions = this.transaction.transactions;

        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.apiError = 'Gagal mengambil data transaksi';
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
