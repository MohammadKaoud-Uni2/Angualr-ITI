import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

     private behaviourSubject!:BehaviorSubject<boolean>
  constructor() {
    this.behaviourSubject= new BehaviorSubject<boolean>(false)
   }

   
   login(){
    localStorage.setItem('token','asdasddasklsadlkdsalk212');
    this.behaviourSubject?.next(true);
    
   }
   GetUserToken():any{
    return localStorage.getItem('token');
   }
  
   logout(){{
    localStorage.removeItem('token')
    this.behaviourSubject?.next(false);
   }}
   isUserAuth(){
    if(localStorage.getItem('token')==null){
      return false;
    }
    return true;
   }

   getBehaviorSubject(){
    return this.behaviourSubject
   }
}
