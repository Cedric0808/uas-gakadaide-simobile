import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Transaction, TransactionData } from '../transaction';

@Component({
  selector: 'app-detail-transaksi',
  templateUrl: './detail-transaksi.page.html',
  styleUrls: ['./detail-transaksi.page.scss'],
  standalone: false,
})
export class DetailTransaksiPage implements OnInit {
  id: any = 0;
  detailTransaction: TransactionData | null = null;
  loading: boolean = false;
  apiError: string = '';

  constructor(
    private route: ActivatedRoute,
    private transaction: Transaction,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];

      this.loading = true;
      this.apiError = '';
      this.detailTransaction = null;

      this.transaction.transactionDetail(this.id).subscribe({
        next: (data) => {
          if (data != null) {
            this.detailTransaction = this.transaction.convertTransaction(data);
          } else {
            this.apiError = 'Transaksi tidak ditemukan';
          }

          this.loading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.apiError = 'Gagal mengambil detail transaksi';
          this.loading = false;
          this.cdr.markForCheck();
        },
      });
    });
  }
}
