import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root',
})
export class Location {

    constructor(private http: HttpClient) { }

    getLocations() {
        return this.http.get('https://ubaya.fun/hybrid/160424023/simobile/get_locations.php');
    }

}
