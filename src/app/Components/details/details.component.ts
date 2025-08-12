import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from '../../models/StoreModels';
import { ProductServiceService } from '../../services/product-service.service';
import { Location } from '@angular/common';
import { ProductApiService } from '../../services/product-api.service';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  Product?:IProduct|null=null
  CurrentIndex:number=0;
CurrentId:number=0;
  ProductIds?:number[]
  
constructor(private router:ActivatedRoute, private _productService:ProductServiceService ,private routerr:Router,private location:Location,private _productApiService:ProductApiService){
this.ProductIds=this._productService.GetProductIds();
}
  ngOnInit(): void {
    
   this.router.paramMap.subscribe((paramap)=>{
    this.CurrentId=Number(paramap.get("id"))
    this._productApiService.getProductById(this.CurrentId).subscribe({
      next:(response)=>{
        this.Product=response;
      }
    })
  })


 
   


  }
  returnBack(){
    this.location.back();
  }

  Previous(){
  

      var result= this.ProductIds?.findIndex((id)=>id==this.CurrentId)
      if(result!=null){
        this.CurrentIndex=result;
        if(this.ProductIds!=null)
        this.routerr.navigateByUrl(`details/${this.ProductIds[ this.CurrentIndex - 1]}`)
      }
      

       
  }
  Next(){

  
      var result= this.ProductIds?.findIndex((id)=>id==this.CurrentId)
      if(result!=null){
        this.CurrentIndex=result;
        if(this.ProductIds!=null)
        this.routerr.navigateByUrl(`details/${this.ProductIds[ this.CurrentIndex + 1]}`)
      }
      
  }

}
