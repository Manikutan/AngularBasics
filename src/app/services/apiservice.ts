import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {


  baseURL: string = "https://jsonplaceholder.typicode.com/users"
  constructor(private http: HttpClient) { }

  getQuotesAPI() {
    return this.http.get(this.baseURL)
  }

}
