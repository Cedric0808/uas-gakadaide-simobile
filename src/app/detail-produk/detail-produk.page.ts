import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../product';
import { Cart } from '../cart';
import { AnimationController } from '@ionic/angular';

@Component({
  selector: 'app-detail-produk',
  templateUrl: './detail-produk.page.html',
  styleUrls: ['./detail-produk.page.scss'],
  standalone: false,
})
export class DetailProdukPage implements OnInit {
  id: any = 0;

  detailProduct: any = null;

  message: string = '';

  quantityPurchased: string = '';

  error: string = '';

  numberPattern = /^[0-9]+$/;

  loading: boolean = false;
  apiError: string = '';

  constructor(
    private route: ActivatedRoute,
    private product: Product,
    private cart: Cart,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
    });
  }

  ionViewWillEnter() {
    this.cart = new Cart()
    this.loading = true;
    this.apiError = '';
    this.detailProduct = null;

    this.product.productDetail(this.id).subscribe({
      next: (data) => {
        if (data == null) {
          this.apiError = 'Produk tidak ditemukan';
        } else {
          data.id = Number(data.id);
          data.purchasePrice = Number(data.purchasePrice);
          data.sellingPrice = Number(data.sellingPrice);
          data.stock = Number(data.stock);

          if (this.product.getProductById(this.id) == null) {
            this.product.products.push(data);
          } else {
            this.product.updateProduct(
              data.id,
              data.name,
              data.category,
              data.purchasePrice,
              data.sellingPrice,
              data.stock,
              data.image,
            );
          }

          this.detailProduct = this.product.getProductById(this.id);
        }

        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.apiError = 'Gagal mengambil detail produk';
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }

  deleteProduct(id: number) {
    if (this.loading || this.detailProduct == null) {
      return;
    }

    if (
      !confirm(
        'Apakah Anda yakin ingin menghapus produk ini? ' +
          'Produk ini juga akan dikeluarkan dari keranjang jika ada.',
      )
    ) {
      return;
    }

    this.loading = true;
    this.apiError = '';

    this.product.deleteProduct(id).subscribe({
      next: (response: any) => {
        this.loading = false;

        if (response.result === 'success') {
          for (let i = this.cart.cartItems.length - 1; i >= 0; i--) {
            if (this.cart.cartItems[i].id == id) {
              this.cart.cartItems.splice(i, 1);
              this.cart.quantityPurchased.splice(i, 1);
            }
          }

          this.cart.saveCart();

          for (let i = this.product.products.length - 1; i >= 0; i--) {
            if (this.product.products[i].id == id) {
              this.product.products.splice(i, 1);
            }
          }

          this.detailProduct = null;

          alert('Produk berhasil dihapus');

          this.router.navigate(['/produk']);
        } else {
          this.apiError = response.message || 'Gagal menghapus data';
        }

        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.apiError = 'Gagal menghapus produk';
        this.cdr.markForCheck();
      },
    });
  }

  getProductImage(): string {
    if (this.detailProduct.image == '') {
      return 'assets/products/default.png';
    }

    return this.detailProduct.image;
  }

  addToCart() {
    this.checkQuantity();
    if (this.error == '') {
      var success = this.cart.addToCart(
        this.detailProduct,
        Number(this.quantityPurchased),
      );
      if (success) {
        this.message = 'Produk berhasil ditambahkan ke keranjang';
        this.animateCart();
      } else {
        this.error = 'Stock produk tidak cukup';
        this.message = '';
      }
    }
  }

  checkQuantity() {
    if (!this.numberPattern.test(this.quantityPurchased)) {
      this.error = 'Jumlah produk harus berupa angka';
    } else if (Number(this.quantityPurchased) <= 0) {
      this.error = 'Jumlah produk harus lebih dari 0';
    } else if (this.detailProduct.stock < Number(this.quantityPurchased)) {
      this.error = 'Stock produk tidak cukup';
    } else {
      this.error = '';
    }
  }

  animateCart() {
    const cartElement = document.querySelector('#cartAnimation') as HTMLElement;

    if (cartElement != null) {
      const animation = this.animationCtrl
        .create()
        .addElement(cartElement)
        .duration(500)
        .iterations(1)
        .keyframes([
          {
            offset: 0,
            transform: 'scale(1)',
          },
          {
            offset: 0.5,
            transform: 'scale(1.5)',
          },
          {
            offset: 1,
            transform: 'scale(1)',
          },
        ]);

      animation.play();
    }
  }
}
