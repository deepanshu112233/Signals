import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { Shop } from './shop/shop';

const routes: Routes = [
  {
    path: '',
    component: Shop
  }
];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    Shop,
    RouterModule.forChild(routes)
  ]
})
export class Page3 { }
