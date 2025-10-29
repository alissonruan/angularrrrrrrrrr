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
  vetor:Produto[]=[];

}