import { Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { AboutUsComponent } from './Components/about-us/about-us.component';
import { Component } from '@angular/core';
import { ValuesComponent } from './Components/values/values.component';
import { ActiveComponent } from './Components/active/active.component';
import { ContactUsComponent } from './Components/contact-us/contact-us.component';
import { NotfoundComponent } from './Components/notfound/notfound.component';
import { OrderComponent } from './Components/order/order.component';
import { DetailsComponent } from './Components/details/details.component';
import { LoginComponent } from './Components/login/login.component';
import { authguardGuard } from './guards/authguard.guard';
import { AddProductComponent } from './Components/add-product/add-product.component';
import { RegisterComponent } from './Components/register/register.component';

export const routes: Routes = [
    //loadComponent :()=>import('./Components/order/order.component').then((obj)=>obj.OrderComponent)
    {path:"home",component:OrderComponent ,canActivate:[authguardGuard]},
    {path:"login",component:LoginComponent},
    {path:"details/:id",component:DetailsComponent},
    {path:"register",component:RegisterComponent},
    {path:"about",component:AboutUsComponent, children:[
        {path:'',redirectTo:'values', pathMatch:"full"},
        {path:"values",component:ValuesComponent},
        {path:"active",component:ActiveComponent},
    ]},
    {path:"contact",component:ContactUsComponent},
        {path:"addNewProduct",component:AddProductComponent,canActivate:[authguardGuard]},
    {path:"**",component:NotfoundComponent}

    
];
