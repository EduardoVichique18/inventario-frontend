import { CommonModule } from '@angular/common';
import { CategoriasComponent } from './categorias/categorias.component';
import { InventarioRoutingModule } from './inventario-routing.module';
import { ProductosComponent } from './productos/productos.component';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfiguracionComponent } from './configuracion/configuracion.component';
import { EntradasComponent } from './entradas/entradas.component';
import { SalidasComponent } from './salidas/salidas.component';
import { ExistenciasComponent } from './existencias/existencias.component';

@NgModule({
  declarations: [
    ProductosComponent,
    CategoriasComponent,
    ConfiguracionComponent,
    EntradasComponent,
    SalidasComponent,
    ExistenciasComponent
  ],
  imports: [
    CommonModule,
    InventarioRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class InventarioModule { }
