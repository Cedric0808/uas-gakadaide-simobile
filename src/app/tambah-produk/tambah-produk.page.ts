import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Product } from '../product';
import {
  Camera,
  CameraResultType,
  CameraSource
} from '@capacitor/camera';

@Component({
  selector: 'app-tambah-produk',
  templateUrl: './tambah-produk.page.html',
  styleUrls: ['./tambah-produk.page.scss'],
  standalone: false,
})
export class TambahProdukPage implements OnInit {
  // Variabel Input
  new_name: string = '';
  new_category: string = '';
  new_purchasePrice: string = '';
  new_sellingPrice: string = '';
  new_stock: string = '';
  new_image: string = '';

  // Variabel Error Message
  error_name: string = '';
  error_category: string = '';
  error_purchasePrice: string = '';
  error_sellingPrice: string = '';
  error_stock: string = '';

  //Number Pattern
  numberPattern = /^[0-9]+$/;

  loading: boolean = false;
  apiError: string = '';

  //image
  imageType: string = 'URL';
  base64: string = '';

  capturing: boolean = false;
  cameraError: string = '';

  async captureImage() {
    if (this.loading || this.capturing) {
      return;
    }

    this.capturing = true;
    this.cameraError = '';

    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      if (image.base64String) {
        const base64Image =
          'data:image/' + image.format +
          ';base64,' + image.base64String;

        this.base64 = base64Image;
      } else {
        this.cameraError = 'Foto tidak berhasil diambil';
      }
    } catch {
      this.cameraError =
        'Gagal mengambil foto. Periksa izin akses kamera atau coba kembali.';
    }

    this.capturing = false;
    this.cdr.markForCheck();
  }

  checkName() {
    if (this.new_name == '') {
      this.error_name = 'Nama produk wajib diisi';
    } else {
      this.error_name = '';
    }
  }

  checkCategory() {
    if (this.new_category == '') {
      this.error_category = 'Kategori wajib dipilih';
    } else {
      this.error_category = '';
    }
  }

  checkPurchasePrice() {
    if (this.new_purchasePrice == '') {
      this.error_purchasePrice = 'Harga beli wajib diisi';
    } else if (!this.numberPattern.test(this.new_purchasePrice)) {
      this.error_purchasePrice = 'Harga beli harus berupa angka';
    } else if (Number(this.new_purchasePrice) <= 0) {
      this.error_purchasePrice = 'Harga beli harus lebih dari 0';
    } else {
      this.error_purchasePrice = '';
    }
  }

  checkSellingPrice() {
    if (this.new_sellingPrice == '') {
      this.error_sellingPrice = 'Harga jual wajib diisi';
    } else if (!this.numberPattern.test(this.new_sellingPrice)) {
      this.error_sellingPrice = 'Harga jual harus berupa angka';
    } else if (Number(this.new_sellingPrice) <= 0) {
      this.error_sellingPrice = 'Harga jual harus lebih dari 0';
    } else {
      this.error_sellingPrice = '';
    }
  }

  checkStock() {
    if (this.new_stock == '') {
      this.error_stock = 'Stok wajib diisi';
    } else if (!this.numberPattern.test(this.new_stock)) {
      this.error_stock = 'Stok harus berupa angka dan tidak boleh negatif';
    } else {
      this.error_stock = '';
    }
  }

  checkAll() {
    this.checkName();
    this.checkCategory();
    this.checkPurchasePrice();
    this.checkSellingPrice();
    this.checkStock();
  }

  isFormValid(): boolean {
    if (
      this.error_name == '' &&
      this.error_category == '' &&
      this.error_purchasePrice == '' &&
      this.error_sellingPrice == '' &&
      this.error_stock == ''
    ) {
      return true;
    }
    return false;
  }

  submitProduct() {
    if (this.loading || this.capturing) {
      return;
    }

    this.checkAll();
    this.apiError = '';

    if (!this.isFormValid()) {
      return;
    }

    if (this.imageType == 'Camera' && this.base64 == '') {
      this.apiError = 'Foto produk belum diambil';
      return;
    }

    this.loading = true;

    if (this.imageType == 'Camera') {
      const photoName = 'produk_' + new Date().getTime();

      this.product.uploadImage(photoName, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success' && response.url) {
            this.saveProduct(response.url);
          } else {
            this.loading = false;
            this.apiError =
              response.error ||
              'Gagal mengunggah foto produk';
            this.cdr.markForCheck();
          }
        },
        error: () => {
          this.loading = false;
          this.apiError = 'Gagal mengunggah foto produk';
          this.cdr.markForCheck();
        },
      });
    } else {
      this.saveProduct(this.new_image);
    }
  }

  saveProduct(image: string) {
    this.product
      .addProduct(
        this.new_name,
        this.new_category,
        Number(this.new_purchasePrice),
        Number(this.new_sellingPrice),
        Number(this.new_stock),
        image,
      )
      .subscribe({
        next: (response: any) => {
          this.loading = false;

          if (response.result === 'success') {
            alert('Produk berhasil disimpan');

            this.new_name = '';
            this.new_category = '';
            this.new_purchasePrice = '';
            this.new_sellingPrice = '';
            this.new_stock = '';
            this.new_image = '';

            this.base64 = '';
            this.cameraError = '';
            this.imageType = 'URL';
          } else {
            this.apiError =
              response.message || 'Gagal simpan data';
          }

          this.cdr.markForCheck();
        },
        error: () => {
          this.loading = false;
          this.apiError = 'Gagal menyimpan produk';
          this.cdr.markForCheck();
        },
      });
  }



  constructor(
    private product: Product,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit() { }
}
