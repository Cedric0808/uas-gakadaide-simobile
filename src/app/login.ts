import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Login {

    constructor(private http: HttpClient) { }

    login(username: string, password: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('username', username);
        body.set('password', password)
        const urlEncodedData = body.toString();

        return this.http.post("https://ubaya.fun/hybrid/160424023/simobile/login.php", urlEncodedData, { headers });
    }
}
