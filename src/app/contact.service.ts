import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  test = "How r u?";
  constructor(private http: HttpClient) { }

  httpGet(url) {
    return this.http.get(url);
  }
  
  httpPost(url, {}) {
    return this.http.post(url, { name: "Subrat" });
  }

  sendEmail(url, data) {
    return this.http.post(url, data);
  }
}
