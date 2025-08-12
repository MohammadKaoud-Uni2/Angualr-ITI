import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[Cardhighlight]',
  standalone: true
})
export class CardhighlighDirective implements OnChanges {

 @Input('Cardhighlight') DefaultColor:string='black';
 @Input() externalColor:string='red';
  constructor(private ele:ElementRef) 
  {
    
   }
  ngOnChanges(): void {
    this.ele.nativeElement.style.backgroundColor=this.DefaultColor;
  }
   @HostListener('mouseover')public in(){
   this.ele.nativeElement.style.backgroundColor=this.externalColor; 
   }
   @HostListener('mouseout')public out(){
    this.ele.nativeElement.style.backgroundColor=this.DefaultColor;
   }


}
