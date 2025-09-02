import { Routes } from '@angular/router';
import { LojaComponent } from './component/loja-component/loja-component';
import { HomeComponent } from './component/home-component/home-component';
import { ProdutoComponent } from './component/produto-component/produto-component';

export const routes: Routes = [
{path: 'lojas', component: LojaComponent},
{path: '', component: HomeComponent},
{path: 'produtos', component: ProdutoComponent}
];
