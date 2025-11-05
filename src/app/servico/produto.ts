import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Produto } from '../modelo/Produtos';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  //url da api

  url:string = 'http://localhost:3000/produtos';

  //primeiro metodo a ser executado quando referenciada a classe de servico
  constructor(private http:HttpClient){}

  //metodo para selecionar o produto
  selecionar():Observable<Produto[]>{
    return this.http.get<Produto[]>(this.url);
  }

  //metodo para cadastrar produto
  cadastrar(obj:Produto):Observable<Produto>{
    return this.http.post<Produto>(this.url, obj);
  }

  //metodo para alterar produtos
  alterar(obj:Produto):Observable<Produto>{
    return this.http.put<Produto>(`${this.url}/${obj.id}`, obj);
  }

  remover(id:number):Observable<any>{
    return this.http.delete<any>(`${this.url}/${id}`);
  }
}
export { Produto };

