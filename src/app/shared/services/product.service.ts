import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
BASE_URL = environment.PROD_URL
PRODUCT_URL = `${this.BASE_URL}/products/search`
  constructor(private _http:HttpClient) { }

  fetchSeachProduct(query:string){
    let params = new HttpParams()
            .set('q' , query)
    return this._http.get<any>(this.PRODUCT_URL , {params})
  }
}
