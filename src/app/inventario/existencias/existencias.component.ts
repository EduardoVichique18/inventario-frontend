import { Component, OnInit } from '@angular/core';
import { MovimientoService } from '../movimiento.service';
import { ProductoService } from '../productos/producto.service';
import { Movimiento } from '../../models/movimiento.model';
import { Producto } from '../../models/producto.model';

interface Existencia {
  productoId: string;
  nombre: string;
  cantidad: number;
  lote: string;
  ultimaFecha: Date;
}

@Component({
  selector: 'app-existencias',
  templateUrl: './existencias.component.html',
  styleUrls: ['./existencias.component.scss'],
  standalone: false
})
export class ExistenciasComponent implements OnInit {
  existencias: Existencia[] = [];
  movimientos: Movimiento[] = [];
  productos: Producto[] = [];

  constructor(
    private movimientoService: MovimientoService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.productoService.getProductos().subscribe(productos => {
      this.productos = productos;

      this.movimientoService.getMovimientos().subscribe(movs => {
        this.movimientos = movs;

        const agrupadas: { [key: string]: Existencia } = {};

        this.movimientos.forEach(mov => {
          const id = typeof mov.producto === 'string' ? mov.producto : (mov.producto as any)._id;
          const producto = this.productos.find(p => p._id === id);
          if (!producto) return;

          if (!agrupadas[id]) {
            agrupadas[id] = {
              productoId: id,
              nombre: producto.nombre,
              cantidad: 0,
              lote: mov.lote,
              ultimaFecha: mov.fecha
            };
          }

          agrupadas[id].cantidad += mov.tipo === 'entrada' ? mov.cantidad : -mov.cantidad;

          // Actualiza lote y fecha si es un movimiento más reciente
          if (new Date(mov.fecha) > new Date(agrupadas[id].ultimaFecha)) {
            agrupadas[id].lote = mov.lote;
            agrupadas[id].ultimaFecha = mov.fecha;
          }
        });

        this.existencias = Object.values(agrupadas).filter(e => e.cantidad > 0);
      });
    });
  }
}
