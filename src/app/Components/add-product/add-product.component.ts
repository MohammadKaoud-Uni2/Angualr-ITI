import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductApiService } from '../../services/product-api.service';
import { ICategory, IProduct } from '../../models/StoreModels';
import { Router } from '@angular/router';
@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
  categories?:ICategory[]
  newProduct:IProduct={} as IProduct
constructor(private ProductApi:ProductApiService,private router:Router){
  this.ProductApi.getCategories().subscribe({
    next:(categories)=>{
      this.categories=categories;
    }
  })


}
  AddnewProduct(Product:IProduct){
    if(Product!=null){
      this.ProductApi.AddProduct(Product).subscribe({
        next:(response)=>{
          console.log(response);

        },
        error:(err)=>{
          console.log(err);
        },
        complete:()=>{
            console.log("Operation of Add new Product has Been Successfully completed");
        }
      })
      this.router.navigateByUrl("home");
    }
  }
}
