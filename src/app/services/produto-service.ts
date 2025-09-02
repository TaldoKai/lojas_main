import { Injectable } from '@angular/core';
import { ProdutoModel } from '../models/produtoModel';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private produtos: ProdutoModel[] = [
    {id: 1, nome: 'Martelo', preco: 23.70},
    {id: 2, nome: 'Makitaaaa!!!', preco: 89.90},
    {id: 3, nome: 'Lixadeira', preco: 45.50}
  ];

  private nextId = this.produtos.length + 1;
  // private nextId = 4; // caso o de cima não funcione

  listar(): ProdutoModel[]{
    return[...this.produtos]
  }

  adicionar(nome: string, preco: number): ProdutoModel{
    const novo: ProdutoModel = {id: this.nextId++, nome, preco};
    this.produtos.push(novo);
    return novo;
  }

  remover(id: number):void{
    this.produtos = this.produtos.filter(p => p.id !== id);
  }
}
