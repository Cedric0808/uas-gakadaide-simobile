import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Location } from '../location';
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
  markerLokasi: any;
  koordinatCabang: any[] = [];
  markerCabang: any[] = [];

  constructor(private location: Location, private cdr: ChangeDetectorRef) { }

  ngOnInit() { }


  ionViewDidEnter() {
    if (!this.map) {
      this.initializeMap();
      this.showMarker()
    } else {
      this.map.invalidateSize();
    }

  }

  initializeMap() {
    this.map = L.map('map').setView([this.lat, this.lon], 13);

    const googleStreets = L.tileLayer(
      'http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }
    );
    googleStreets.addTo(this.map);
  }

  showMarker() {
    this.location.getLocations().subscribe({
      next: (res: any) => {
        if (res.result === 'success') {
          this.koordinatCabang = res.data;
          this.markerCabang.forEach(marker => {
            this.map.removeLayer(marker);
          });
          var markerIcon = L.icon({
            iconUrl: 'https://toppng.com/uploads/preview/in-location-map-icon-navigation-symbol-ma-google-maps-marker-blue-11562916561qaf3tyejum.png', iconSize: [50, 50],
            iconAnchor: [25, 0],
          });
          this.markerCabang = [];
          this.koordinatCabang.forEach((cabang: any) => {
            const marker = L.marker([Number(cabang.lat), Number(cabang.lng)], { icon: markerIcon });

            var desc =
              cabang.nama_cabang + "<br>" +
              cabang.alamat + "<br>" +
              "Jam operasional: " + cabang.jam_operasional + " jam per hari";

            marker.addTo(this.map).bindPopup(desc);
            this.markerCabang.push(marker);
          });
        }
        this.cdr.markForCheck();
      }
    });
  }
}
