import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-peta-cabang',
  templateUrl: './peta-cabang.page.html',
  styleUrls: ['./peta-cabang.page.scss'],
  standalone: false,
})
export class PetaCabangPage implements OnInit {
  lat: number = Number(localStorage.getItem("app_lat") ?? 0);
  lon: number = Number(localStorage.getItem("app_lng") ?? 0);
  map: any;

  constructor() {}

  ngOnInit() {}

  ionViewDidEnter() {
    if (!this.map) {
      this.initializeMap();
    } else {
      this.map.invalidateSize();
    }
  }

  initializeMap() {
    this.map = L.map('map').setView([this.lat, this.lon], 13);

    const streets = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      },
    );

    streets.addTo(this.map);
  }
}
