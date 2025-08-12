import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { classStore, Discount, ICategory, IProduct, Istore } from '../../models/StoreModels';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardhighlighDirective } from '../../Directives/cardhighligh.directive';
import { SquarePipe } from '../../pipes/square.pipe';
import { ProductServiceService } from '../../services/product-service.service';
import { NotifcationService } from '../../services/notifcation.service';
import { filter, map, Subscription } from 'rxjs';
import { ProductApiService } from '../../services/product-api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,FormsModule,CardhighlighDirective,SquarePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnChanges,OnInit,OnDestroy {
Mydate?:Date=new Date();
products?:IProduct[]
categories?:ICategory[]
currentPrice?:number|undefined;
CurrentSelectedId?:number;
testPipe:number=2;
subscription?:Subscription;
filteredProduct?:IProduct[]
@Input() ReceviedCategoryId?:number=0;
@Output()CalculatedPrice:EventEmitter<number>=new EventEmitter<number>();
@Output()newProduct:EventEmitter<IProduct>=new EventEmitter<IProduct>();

constructor(private _productService:ProductServiceService ,private notifcationService:NotifcationService,private _productApiService:ProductApiService,private route:Router){
this.ReceviedCategoryId=0;

this.currentPrice=0;

}
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
   this._productApiService.getAllProduct().subscribe({
    next:(response)=>{
      if(response){
         console.log(response);
        this.filteredProduct=response
      }
    }
   })
   this.subscription=this.notifcationService.SendNotifcation().pipe(
    map((msg)=>`${msg} mohammad`),
   filter((msg)=>(msg.startsWith("M")))

  
    
    
   
   ).subscribe({
    next(value) {
      console.log(value)
    },
  error(err) {
    console.log(err)
  },
  complete() {
    console.log("successfully complete the notifcation system")
  },
  
}
   )}

  ngOnChanges(): void {
   this.filterProduct();
  }
buy(product:IProduct,quantity:string){
  if(product!=null&&quantity!=null &&this.currentPrice!=null){
  this.currentPrice+=Number(product.price)*Number(quantity);
  product.quantity=product.quantity-1;
  this.CalculatedPrice?.emit(this.currentPrice);
  this.newProduct?.emit(product);
}

}
NavigateToAddProduct(){
  this.route.navigateByUrl('addNewProduct');

}

filterProduct(){
//  console.log("Changes Are Coming")
//  console.log(this.ReceviedCategoryId);
//   if(this.ReceviedCategoryId==0){
//     this.filteredProduct=this.products;
//   }
//   else{
//     console.log("Already filtered")
// this.filteredProduct = this.products?.filter((prod) => 
//     prod.categoryId == this.ReceviedCategoryId
// );
if(this.ReceviedCategoryId){
  console.log(`Received CategoryId ${this.ReceviedCategoryId}`);
this._productApiService.getProductsByCatId(this.ReceviedCategoryId).subscribe({
  next:(response)=>{
  console.log("API Response Length:", response.length);

    this.filteredProduct=response;
    console.log(response);
  },
  error:(err)=>{
    console.log(err)
  }
  ,complete:()=>{
    console.log("mission complete");
  }

})

}

  }

}



