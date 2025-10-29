import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'produtos'
})
export class ProdutosPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
