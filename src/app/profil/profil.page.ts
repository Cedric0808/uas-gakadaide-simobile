import { Router } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: false,
})
export class ProfilPage implements OnInit {
  storeName: string = ""
  cashierName: string = ""
  businessType: string = ''
  applicationName: string = ""
  applicationStatus: string = ""

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  loggedIn: boolean = false

  ngOnInit() { }

  ionViewWillEnter() {
    this.loggedIn = localStorage.getItem("app_fullname") ? true : false;
    this.storeName = localStorage.getItem('app_nama_cabang') ?? 'Toko Makmur Jaya';
    this.cashierName = localStorage.getItem('app_fullname') ?? 'Bu Marni';
    this.businessType = 'Toko Kelontong';
    this.applicationName = 'SIMOBILE';
    this.applicationStatus = 'Online';
    this.cdr.markForCheck()
  }

  logout() {
    localStorage.removeItem("app_id_toko");
    localStorage.removeItem("app_username");
    localStorage.removeItem("app_fullname");
    localStorage.removeItem("app_nama_cabang");
    localStorage.removeItem("app_lat");
    localStorage.removeItem("app_lng");

    this.router.navigate(['/tabs/home']);
  }
}