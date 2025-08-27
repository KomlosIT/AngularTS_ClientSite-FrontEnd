import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Data } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private http: HttpClient) {}
  getAllcategory(category: Data): Observable<any> {
    return this.http.get('http://localhost:5153/api/get-all-category');
  }
  // addcategory(category: Data): Observable<any> {
  //   return this.http.post<any>(
  //     'http://localhost:5153/api/add-category',
  //     category
  //   );
  // }
  // export class CategoryService {
  //   constructor(private http: HttpClient) {}

  //   getCategory(ID: string) {
  //     return this.http.get(`http://localhost:5153/api/get-category/{id}`);
  //   }
  // }
  // export class CategoryService {
  //   private baseUrl = 'http://localhost:5153/api';  // Update this URL based on your API

  //   constructor(private http: HttpClient) {}

  //   // Method to get all categories from the backend
  //   getAllCategories(): Observable<any> {
  //     return this.http.get(`${this.baseUrl}/get-all-categories`);
  //   }
  //}
}
