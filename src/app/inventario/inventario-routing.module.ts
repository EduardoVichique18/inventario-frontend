// src/app/inventario/inventario-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductosComponent } from './productos/productos.component';
import { CategoriasComponent } from './categorias/categorias.component';
import { ConfiguracionComponent } from './configuracion/configuracion.component';
import { EntradasComponent } from './entradas/entradas.component';
import { SalidasComponent } from './salidas/salidas.component';
import { ExistenciasComponent } from './existencias/existencias.component';

const routes: Routes = [
    { path: 'productos', component: ProductosComponent },
    { path: 'categorias', component: CategoriasComponent },
    { path: 'configuracion', component: ConfiguracionComponent },  
    { path: 'entradas', component: EntradasComponent },
    { path: 'salidas', component: SalidasComponent },
    { path: 'existencias', component: ExistenciasComponent },
    
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class InventarioRoutingModule { }
