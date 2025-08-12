import { AfterViewInit, Component, ElementRef, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ICategory, IProduct } from '../../models/StoreModels';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from "../home/home.component";
import { Router } from '@angular/router';
import { ProductApiService } from '../../services/product-api.service';
import { subscribeOn } from 'rxjs';


@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule, HomeComponent],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnChanges,OnInit,AfterViewInit {
  categories?:ICategory[];
  SelectedCategoryId?:number;
  CurrentBalance?:number=0;
  CurrentProducts?:IProduct[]
 @ViewChild("TestViewChild") element!:ElementRef;
 @ViewChild("TestComponent")ProductsComponent!:HomeComponent;
constructor(private router:Router,_productApiService:ProductApiService){
_productApiService.getCategories().subscribe({
  next:(response)=>{
    this.categories=response;
  }
})
this.CurrentProducts=[];

}
  ngAfterViewInit(): void {
 this.element.nativeElement.value="Kaoud"
 console.log("this is inner call")
 console.log(this.ProductsComponent.filteredProduct);
  }



  ngOnInit(): void {
  this.CurrentProducts=this.CurrentProducts;
  }
  ngOnChanges(): void {
    console.log(this.CurrentProducts);
      this.CurrentProducts=this.CurrentProducts;
  }
ReceiveTotalPrice(value:number){
this.CurrentBalance=value;
}
AddProduct(product:IProduct){
 
  this.CurrentProducts?.push(product);
 
  
}
DeleteProduct(product:IProduct){
 this.CurrentProducts=this.CurrentProducts?.filter((prod)=>(prod!=product));

 
}


ProductDetail(id:Number){

this.router.navigate(["details",id]);
}
}
