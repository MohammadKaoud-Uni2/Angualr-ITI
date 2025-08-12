import { Injectable } from '@angular/core';
import { IProduct } from '../models/StoreModels';


@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {
products?:IProduct[]
  constructor() {
    this.products=[{id:100,name:"Dell",imgUrl:"https://picsum.photos/200/300",categoryId:1,price:12000,quantity:3},
  {id:200,name:"Dell",imgUrl:"https://picsum.photos/200/300",categoryId:1,price:12000,quantity:3},
  {id:300,name:"toshiba",imgUrl:"https://picsum.photos/200/300",categoryId:1,price:14000,quantity:5},
  {id:400,name:"hp",imgUrl:"https://picsum.photos/200/300",categoryId:1,price:144000,quantity:2},
  {id:500,name:"iphone",imgUrl:"https://picsum.photos/200/300",categoryId:2,price:1200,quantity:11},
  {id:600,name:"samsung",imgUrl:"https://picsum.photos/200/300",categoryId:2,price:900,quantity:14},
  {id:700,name:"A7a",imgUrl:"https://picsum.photos/200/300",categoryId:3,price:1400,quantity:1}

]
   }
   GetAllProducts(){
    return this.products;
   }
   GetProductById(id:number){
    let foundedproduct=this.products?.find((prod)=>(prod.id==id));
    return foundedproduct?foundedproduct:null;
   }
   GetProductByCategoryId(CategoryId:number){
    if(CategoryId==0){
      return this.products;
    }
    else{
     return this.products?.filter((prod)=>(prod.categoryId==CategoryId));
    }
   }
   GetProductIds(){
    return this.products?.map((prod)=>(prod.id));
   }
}
