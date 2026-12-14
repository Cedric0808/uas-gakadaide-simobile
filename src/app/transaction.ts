import { Injectable } from '@angular/core';
import { Product } from './product';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TransactionItem {
  id: number;
  name: string;
  category: string;
  sellingPrice: number;
  quantity: number;
}

export interface TransactionData {
  id: number;
  date: string;
  total: number;
  cabang: string;
  items: TransactionItem[];
}

@Injectable({
  providedIn: 'root',
})
export class Transaction {
  transactions: TransactionData[] = [];

  products: any[] = [];

  constructor(private http: HttpClient) {}

  transactionList(): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424023/simobile/transactions.php',
    );
  }

  transactionDetail(id: number): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424023/simobile/transaction_detail.php?id=' +
        id,
    );
  }

  convertTransaction(data: any): TransactionData {
    const items: TransactionItem[] = [];

    for (let i in data.items) {
      items.push({
        id: Number(data.items[i].id),
        name: data.items[i].name,
        category: data.items[i].category,
        sellingPrice: Number(data.items[i].sellingPrice),
        quantity: Number(data.items[i].quantity),
      });
    }

    const currentDate = new Date(data.date + 'T00:00:00');
    const d = currentDate.getDate();
    const m = currentDate.getMonth() + 1;
    const y = currentDate.getFullYear();

    return {
      id: Number(data.id),
      date: d + '-' + m + '-' + y,
      cabang: data.nama_cabang,
      total: Number(data.total),
      items: items,
    };
  }

  setTransactions(data: any[]) {
    this.transactions = [];

    for (let i in data) {
      this.transactions.push(this.convertTransaction(data[i]));
    }
  }

  checkout(cartItems: any[], quantityPurchased: number[], total: number) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    const body = new URLSearchParams();

    body.set('count', cartItems.length.toString());
    body.set('total', total.toString());
    body.set('id_toko', localStorage.getItem('app_id_toko') ?? '1');

    for (let i = 0; i < cartItems.length; i++) {
      body.set('id' + i, cartItems[i].id.toString());

      body.set('quantity' + i, quantityPurchased[i].toString());
    }

    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424023/simobile/checkout.php',
      urlEncodedData,
      { headers },
    );
  }

  addTransaction(cartItems: any[], quantityPurchased: number[], total: number) {
    var transactionItems: any[] = [];

    for (var i in cartItems) {
      transactionItems.push({
        id: cartItems[i].id,
        name: cartItems[i].name,
        category: cartItems[i].category,
        sellingPrice: cartItems[i].sellingPrice,
        quantity: quantityPurchased[i],
      });
    }

    const currentDate = new Date();

    const d = currentDate.getDate();
    const m = currentDate.getMonth() + 1;
    const y = currentDate.getFullYear();

    var transactionDate: string = d + '-' + m + '-' + y;

    this.transactions.push({
      id: this.transactions.length + 1,
      date: transactionDate,
      cabang: localStorage.getItem('app_nama_cabang')?? "SIMobile",
      items: transactionItems,
      total: total,
    });
  }

  getTransactionById(id: any): any {
    for (var i in this.transactions) {
      if (this.transactions[i].id == id) {
        return this.transactions[i];
      }
    }

    return null;
  }

  getTodayTransactionCount(): number {
    const currentDate = new Date();

    const d = currentDate.getDate();
    const m = currentDate.getMonth() + 1;
    const y = currentDate.getFullYear();

    var today: string = d + '-' + m + '-' + y;

    var total: number = 0;

    for (var i in this.transactions) {
      if (this.transactions[i].date == today) {
        total++;
      }
    }

    return total;
  }

  getTodayRevenue(): number {
    const currentDate = new Date();

    const d = currentDate.getDate();
    const m = currentDate.getMonth() + 1;
    const y = currentDate.getFullYear();

    var today: string = d + '-' + m + '-' + y;

    var total: number = 0;

    for (var i in this.transactions) {
      if (this.transactions[i].date == today) {
        total += this.transactions[i].total;
      }
    }

    return total;
  }

  getBestSellingProduct(): string {
    var soldProducts: any[] = [];

    for (var i in this.transactions) {
      for (var j in this.transactions[i].items) {
        var item = this.transactions[i].items[j];

        var found: boolean = false;

        for (var k in soldProducts) {
          if (soldProducts[k].id == item.id) {
            soldProducts[k].quantity += item.quantity;

            found = true;
            break;
          }
        }

        if (!found) {
          soldProducts.push({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
          });
        }
      }
    }

    var bestProduct: string = 'Belum ada';
    var highestCount: number = 0;

    for (var i in soldProducts) {
      if (soldProducts[i].quantity > highestCount) {
        highestCount = soldProducts[i].quantity;
        bestProduct = soldProducts[i].name;
      }
    }

    if (highestCount == 0) {
      return 'Belum ada';
    }

    return bestProduct + ' (' + highestCount + ' barang)';
  }
}
