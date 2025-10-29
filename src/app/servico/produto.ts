import { Injectable } from '@angular/core';
import {ProdutoService} from '../servico/produto.service'

@Injectable({
  providedIn: 'root'
})
export class Produto {
  //Constructor
  constructor(private servico:Produto){

  }

  //Metodo para selecionar todos os produtos
  selecionar(){}
}
