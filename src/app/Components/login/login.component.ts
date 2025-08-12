import { Component } from '@angular/core';
import { AuthServiceService } from '../../services/auth-service.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  isUserAuth?:boolean
constructor(private _authService:AuthServiceService){
this.isUserAuth=_authService.isUserAuth();
}
login(){
  if(this.isUserAuth==false){
this._authService.login();
this.isUserAuth=this._authService.isUserAuth();
  }
}
logout(){
  if(this.isUserAuth==true){
this._authService.logout();
this.isUserAuth=this._authService.isUserAuth();
  }
}
}
