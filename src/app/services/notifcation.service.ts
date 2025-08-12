import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotifcationService  {
notification:string[]
  constructor() {
    this.notification=["follower has been viewed your profile right now","SomeOne Sent you a friend request"
      ,"Mohammad kaoud ","","Hazem Bizreh"
    ]

   }




  SendNotifcation(){ 
    var counter=0;

     return new Observable<string>((observer)=>{
         let notifcationInterval= setInterval(()=>{
              console.log(counter);
            if(counter==this.notification.length){
              observer.complete()
              observer.unsubscribe();
            }
            if(this.notification[counter]==""){
              observer.error("error babe")
              observer.unsubscribe();
            }
            observer.next(this.notification[counter])
            counter++
          },2000)
         return {
          unsubscribe() {
            clearInterval(notifcationInterval);
          },
         }

    })

  }
}
