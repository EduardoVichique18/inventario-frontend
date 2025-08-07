import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { MovimientoService } from '../movimiento.service';
import { ProductoService } from '../productos/producto.service';
import { Movimiento } from '../../models/movimiento.model';
import { Producto } from '../../models/producto.model';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-entradas',
  templateUrl: './entradas.component.html',
  styleUrls: ['./entradas.component.scss'],
  standalone: false,
})
export class EntradasComponent implements OnInit {
  entradas: Movimiento[] = [];
  productos: Producto[] = [];

  nuevaEntrada: Movimiento = {
    tipo: 'entrada',
    cantidad: 0,
    lote: '',
    producto: '',
    fecha: new Date(),
    observaciones: ''
  };



  constructor(
    private movimientoService: MovimientoService,
    private productoService: ProductoService
  ) { }

  ngOnInit(): void {
    this.obtenerEntradas();
    this.obtenerProductos();
  }



  obtenerProductos(): void {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  obtenerEntradas(): void {
    this.movimientoService.getMovimientos().subscribe(movimientos => {
      this.entradas = movimientos.filter(m => m.tipo === 'entrada');
    });
  }

  obtenerNombreProducto(producto: any): string {
    if (!producto) return 'Producto no encontrado';

    if (typeof producto === 'string') {
      const encontrado = this.productos.find(p => p._id === producto);
      return encontrado ? encontrado.nombre : 'Producto no encontrado';
    }

    if (typeof producto === 'object' && producto.nombre) {
      return producto.nombre;
    }

    return 'Producto no encontrado';
  }

  agregarEntrada(): void {
    if (!this.nuevaEntrada.observaciones || this.nuevaEntrada.observaciones.trim() === '') {
      this.nuevaEntrada.observaciones = 'Sin observaciones';
    }

    this.movimientoService.agregarMovimiento(this.nuevaEntrada).subscribe(() => {
      // Actualizar lista de entradas
      this.obtenerEntradas();



      // Limpiar formulario
      this.nuevaEntrada = {
        tipo: 'entrada',
        producto: '',
        lote: '',
        cantidad: 0,
        fecha: new Date(),
        observaciones: ''
      };
    });
  }
}
