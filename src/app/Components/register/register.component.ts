import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Reactive } from '@angular/core/primitives/signals';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,JsonPipe,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  reactiveForm!:FormGroup
  constructor(){
    this.reactiveForm=new FormGroup({
      name:new FormControl(''),
      email:new FormControl(''),
      password:new FormControl(''),
      address:new FormGroup({
        city:new FormControl(''),
        street:new FormControl('')
      }),
      phoneNumbers:new FormArray([new FormControl('')])
    })
  }
  get name(){
    return this.reactiveForm.get('name')
  }
  get phoneNumbers(){
   return this.reactiveForm.get('phoneNumbers') as FormArray;
  }
  AddphoneNumber(){
    this.phoneNumbers.push(new FormControl(''));
  }
}
