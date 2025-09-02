import { Component, OnInit, inject } from '@angular/core';
import { ProdutoService } from '../../services/produto-service';
import { ProdutoModel } from '../../models/produtoModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produto-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.css'
})
export class ProdutoComponent implements OnInit{

  private service = inject(ProdutoService)

  produtos: ProdutoModel[]=[];
  novoNome = '';
  novoPreco = 0;

  ngOnInit(){
    this.carregar();
  }

  carregar(){
    this.produtos = this.service.listar();
  }

  adicionar(){
    const nome = this.novoNome.trim();
    const preco = this.novoPreco;
    if(!nome || !preco || preco == 0) return;
    this.service.adicionar(nome, preco);
    this.novoNome = '';
    this.novoPreco = 0;
    this.carregar();
  }

  remover(id: number){
    this.service.remover(id);
    this.carregar();
  }
}
