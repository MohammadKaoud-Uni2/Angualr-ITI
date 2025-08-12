import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { counterAction, decreaseCounter } from '../../store/counter.action';
import { langChange } from '../../store/lang.action';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterOutlet,RouterLink,CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent implements OnInit,OnChanges{




  constructor(private router:ActivatedRoute ,private rr:Router,private store:Store<{counter:number}>,private secondStore:Store<{lang:string}>){

  }
  ngOnChanges(): void {
  this.secondStore.select("lang").subscribe({
    next:(response)=>{
       this.langauge=response;
    }
  })
  }
  fakeNumber:number=0;
  langauge?:string;

  ngOnInit(): void {
      this.store.select("counter").subscribe({
        next:(value)=>{
          this.fakeNumber=value;
        }
      }
    )
    this.secondStore.select("lang").subscribe({
      next:(value)=>{
        this.langauge=value;
      }
    })
  }
NavigateToValue(){
this.rr.navigateByUrl("about/values")
}
NavigateToActive(){
  this.rr.navigateByUrl("about/active")
}
decreaseCounter(){
this.store.dispatch(decreaseCounter())
}
increaseCounter(){
 this.store.dispatch(counterAction())
}
changeDirection(){

  let test:string="";
  this.secondStore.select("lang").subscribe({
    next:(value)=>{
        test=value;
    }
  })
  console.log(`language before change ${test}`)



  if(test==="ar"){

    this.secondStore.dispatch(langChange({"lang":'en'}))
    console.log("changed to English Direction")
  }
  else if(test==="en"){

     this.secondStore.dispatch(langChange({"lang":'ar'}))
     console.log("changed to arabic Direction");

  }


}





}
