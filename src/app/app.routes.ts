import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Shop } from './page3/shop/shop';
import { Page1 } from './page1/page1';


export const routes: Routes = [
    {path:'shop', component: Shop},
    {path:'page1',component: Page1},

    {
        path: 'page2',
        loadChildren: () => import('./page2/page2-module').then(m => m.Page2)
    },

    {
        path:'page3',
        loadChildren: () => import('./page3/page3-module').then(m => m.Page3)
    }

];
