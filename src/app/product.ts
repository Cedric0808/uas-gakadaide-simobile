import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  products: any[] = [];
  private readonly http = inject(HttpClient);

  constructor() { }

  uploadImage(p_name: string, p_base64: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });
    const body = new URLSearchParams();
    body.set('name', p_name.toString());
    body.set('base64', p_base64.toString());
    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424023/simobile/upload_image.php',
      urlEncodedData,
      { headers },
    );
  }


  productList(): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424023/simobile/products.php',
    );
  }

  productDetail(id: number): Observable<any> {
    return this.http.get(
      'https://ubaya.fun/hybrid/160424023/simobile/product_detail.php?id=' + id,
    );
  }

  setProducts(data: any[]) {
    this.products.length = 0;

    for (var item of data) {
      item.id = Number(item.id);
      item.purchasePrice = Number(item.purchasePrice);
      item.sellingPrice = Number(item.sellingPrice);
      item.stock = Number(item.stock);

      this.products.push(item);
    }
  }

  getProductById(id: any): any {
    for (var i: number = 0; i < this.products.length; i++) {
      if (this.products[i].id == id) {
        return this.products[i];
      }
    }

    return null;
  }

  reduceStock(cartItems: any[], quantityPurchased: number[]) {
    for (var i in cartItems) {
      for (var j in this.products) {
        if (this.products[j].id == cartItems[i].id) {
          if (this.products[j].stock > 0) {
            this.products[j].stock -= quantityPurchased[i];
          }
          break;
        }
      }
    }
  }

  getProductCount(): number {
    return this.products.length;
  }

  addProduct(
    name: string,
    category: string,
    purchasePrice: number,
    sellingPrice: number,
    stock: number,
    image: string,
  ) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    const body = new URLSearchParams();

    body.set('name', name);
    body.set('category', category);
    body.set('purchasePrice', purchasePrice.toString());
    body.set('sellingPrice', sellingPrice.toString());
    body.set('stock', stock.toString());
    body.set('image', image);

    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424023/simobile/add_product.php',
      urlEncodedData,
      { headers },
    );
  }

  updateProduct(
    id: any,
    name: string,
    category: string,
    purchasePrice: number,
    sellingPrice: number,
    stock: number,
    image: string,
  ) {
    for (var i in this.products) {
      if (this.products[i].id == id) {
        this.products[i].name = name;
        this.products[i].category = category;
        this.products[i].purchasePrice = purchasePrice;
        this.products[i].sellingPrice = sellingPrice;
        this.products[i].stock = stock;
        this.products[i].image = image;
        break;
      }
    }
  }

  updateProductAPI(
    id: number,
    name: string,
    category: string,
    purchasePrice: number,
    sellingPrice: number,
    stock: number,
    image: string,
  ) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    const body = new URLSearchParams();

    body.set('id', id.toString());
    body.set('name', name);
    body.set('category', category);
    body.set('purchasePrice', purchasePrice.toString());
    body.set('sellingPrice', sellingPrice.toString());
    body.set('stock', stock.toString());
    body.set('image', image);

    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424023/simobile/update_product.php',
      urlEncodedData,
      { headers },
    );
  }

  deleteProduct(id: number) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    });

    const body = new URLSearchParams();

    body.set('id', id.toString());

    const urlEncodedData = body.toString();

    return this.http.post(
      'https://ubaya.fun/hybrid/160424023/simobile/delete_product.php',
      urlEncodedData,
      { headers },
    );
  }
}
