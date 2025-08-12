import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'square',
  standalone: true
})
export class SquarePipe implements PipeTransform {

  transform(value: number,pow:number, ...args: unknown[]): unknown {
    return Math.pow(value,pow);
  }

}
