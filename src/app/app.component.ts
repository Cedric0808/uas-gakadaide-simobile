import { Component, ChangeDetectorRef } from '@angular/core';
import { Theme } from './theme';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  showSplash: boolean = true;
  showOfflineFallback: boolean = !navigator.onLine;
  offlineMessage: string = '';

  openCachedProducts() {
    this.showOfflineFallback = false;
    this.router.navigate(['/produk']);
  }

  retryConnection() {
    if (navigator.onLine) {
      window.location.reload();
    } else {
      this.offlineMessage = 'Koneksi internet masih belum tersedia.';
    }
  }

  constructor(
    private theme: Theme,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    defineCustomElements(window);
    setTimeout(() => {
      this.showSplash = false;
      this.cdr.markForCheck();
    }, 1500);
  }

  getThemeClass(): string {
    return this.theme.getThemeClass();
  }
}
