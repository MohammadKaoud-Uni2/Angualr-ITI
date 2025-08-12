import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';
import { AuthServiceService } from '../../services/auth-service.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,CommonModule,FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  isUserlogedIn!:boolean
constructor(private authService:AuthServiceService){

}
 
  ngOnInit(): void {
    console.log("onInit");
  
   this.authService.getBehaviorSubject()?.subscribe({
    
      next:(response)=>{
        console.log(response)
        console.log('inside subscriptions')
        this.isUserlogedIn=response;
      }
    })
          console.log(this.isUserlogedIn);

  }
}
