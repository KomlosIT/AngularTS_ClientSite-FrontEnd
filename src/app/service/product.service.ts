import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private baseUrl = 'https://localhost:5001/api'; // Adjust URL based on your API's address

  constructor(private http: HttpClient) {}

  // Get all products
  getAllProducts(): Observable<any> {
    return this.http.get(`http://localhost:5153/api/get-all-products`);
  }

  // Get a single product by ID
  getProduct(id: number): Observable<any> {
    return this.http.get(`http://localhost:5153/api/get-product/{id}`);
  }

  // Add a product
  addProduct(data: any): Observable<any> {
    return this.http.post(`http://localhost:5153/api/add-product`, data);
  }

  // Update a product by ID
  // updateProduct(data: any): Observable<any> {
  //   return this.http.put(`http://localhost:5153/api/update-product`, data);
  // }

  // Delete a product by ID
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`http://localhost:5153/api/delete-product/{id}`);
  }
  getproductbyID(data: any): Observable<any> {
    return this.http.post(
      'http://localhost:5153/api/Product/Get/Product/ById',
      data
    );
  }
  updateProduct(data: any): Observable<any> {
    const headers = { 'Content-Type': 'application/json' }; // Optional headers
    return this.http.put(`http://localhost:5153/api/update-product`, data, {
      headers,
    });
  }
}
