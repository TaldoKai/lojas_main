import { Injectable } from '@angular/core';
import { LojaModel } from '../models/lojaModel';

@Injectable({
  providedIn: 'root'
})
export class LojaService {

  private lojas: LojaModel[] = [
    {id: 1, nome: 'Kalunga', endereco: 'rua benjamin', telefone: '(49) 9 8888-5555', cnpj: '72.321.548/0001-54'},
    {id: 2, nome: 'Loja de Makitaaaa!!!', endereco: 'rua Jacutinga', telefone: '(49) 9 4444-1111', cnpj: '72.542.548/0025-54'},
    {id: 3, nome: 'WallMart', endereco: 'rua Lenga Lenga', telefone: '(49) 9 3333-2222', cnpj: '72.123.548/0002-54'}
  ];

  private nextId = this.lojas.length + 1;
  // private nextId = 4; // caso o de cima não funcione

  listar(): LojaModel[]{
    return[...this.lojas]
  }

  adicionar(nome: string, endereco: string, telefone: string, cnpj: string): LojaModel{
    const novo: LojaModel = {id: this.nextId++, nome, endereco, telefone, cnpj};
    this.lojas.push(novo);
    return novo;
  }

  remover(id: number):void{
    this.lojas = this.lojas.filter(p => p.id !== id);
  }
}
