import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../services/auth-service.service';
import { inject } from '@angular/core';

export const authguardGuard: CanActivateFn = (route, state) => {
 let Authservice=inject(AuthServiceService);
 let router=inject(Router);
 if(Authservice.isUserAuth()){
  return true;
 }
  router.navigateByUrl('login');
 return false;

};
