import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Signaldemo } from './signaldemo/signaldemo';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: Signaldemo
  }
];


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    Signaldemo,
    RouterModule.forChild(routes)
  ]
})
export class Page2 { }
