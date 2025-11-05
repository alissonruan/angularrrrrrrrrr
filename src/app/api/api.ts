import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { Produto } from '../modelo/Produtos';


@Component({
  selector: 'app-projeto',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './api.html',
  styleUrl: './api.css'
})

export class Api {
  btnCadastrar:boolean = true;

  formulario = new FormGroup({
    id: new FormControl(null),
    nome: new FormControl(''),
    valor: new FormControl(null)
  });

  servico: any;
  vetor: any;

  cadastrar(){
    this.servico.cadastrar(this.formulario.value as unknown as Produto).subscribe((retorno: any)=>{
      this.vetor.push(retorno);
      this.formulario.reset();
    });
  }

  selecionarProduto(indice:number){
    this.formulario.setValue({
      id: this.vetor[indice].id,
      nome: this.vetor[indice].nome,
      valor: this.vetor[indice].valor
    });
    this.btnCadastrar = false;
  }

  alterar(){
    this.servico.alterar(this.formulario.value as unknown as Produto).subscribe((retorno: any)=>{
      let indiceAlterado = this.vetor.findIndex((obj: { id: null | undefined; })=>{
        return this.formulario.value.id === obj.id;
      });

      this.vetor [indiceAlterado] = retorno;

      this.formulario.reset();

      this.btnCadastrar = true;
    })
  }

  remover(){
    this.servico.remover(this.formulario.value.id).subscribe(()=>{
      let indiceRemovido = this.vetor.findIndex((obj: { id: null | undefined; })=>{
        return obj.id === this.formulario.value.id;
      });
      this.vetor.splice(indiceRemovido, 1);
      this.formulario.reset();
      this.btnCadastrar = true;
    })
  }
}