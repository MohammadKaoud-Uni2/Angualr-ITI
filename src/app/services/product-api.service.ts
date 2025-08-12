import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICategory, IProduct } from '../models/StoreModels';
import { environment } from '../../environments/environment';
import { AuthServiceService } from './auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  constructor(private httpClient:HttpClient,private _authService:AuthServiceService) {

   
   }
   getAllProduct(){
    
    return this.httpClient.get<IProduct[]>(`${environment.baseUrl.toString()}`,{
      headers:new HttpHeaders({
        "Authentication":this._authService.GetUserToken()
      })
      
    }
     
   
  );
   }
   getProductById(id:number){
    return this.httpClient.get<IProduct>(`${environment.baseUrl.toString()}?id=${id}`)

   }
  getProductsByCatId(catId: number): Observable<IProduct[]> {
    let CustomHttpparams: HttpParams = new HttpParams().append("categoryId", catId.toString());
    console.log(`CategoryID from Service Layer: ${catId}`);
    return this.httpClient.get<IProduct[]>(`${environment.baseUrl.toString()}`, {
      params: CustomHttpparams
    });
  }
   getCategories(){
    return this.httpClient.get<ICategory[]>(`${environment.CategoryBaseUrl.toString()}`);
   }
   AddProduct(Product:IProduct){
    return this.httpClient.post<IProduct>(`${environment.baseUrl.toString()}`,Product)
   }


}
