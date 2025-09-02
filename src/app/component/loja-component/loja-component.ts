import { Component, OnInit, inject } from '@angular/core';
import { LojaService } from '../../services/loja-service';
import { LojaModel } from '../../models/lojaModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loja-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './loja-component.html',
  styleUrl: './loja-component.css'
})
export class LojaComponent implements OnInit{

  private service = inject(LojaService)

  lojas: LojaModel[]=[];
  novoNome = '';
  novoEndereco = '';
  novoTelefone = '';
  novoCnpj = '';

  ngOnInit(){
    this.carregar();
  }

  carregar(){
    this.lojas = this.service.listar();
  }

  adicionar(){
    const nome = this.novoNome.trim();
    const endereco = this.novoEndereco.trim();
    const telefone = this.novoTelefone.trim();
    const cnpj = this.novoCnpj.trim();
    if(!nome || !endereco || !telefone || !cnpj) return;
    this.service.adicionar(nome, endereco, telefone, cnpj);
    this.novoNome = '';
    this.novoEndereco = '';
    this.novoTelefone = '';
    this.novoCnpj = '';
    this.carregar();
  }

  remover(id: number){
    this.service.remover(id);
    this.carregar();
  }
}
