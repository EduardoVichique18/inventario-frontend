import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { MovimientoService } from '../movimiento.service';
import { ProductoService } from '../productos/producto.service';
import { Movimiento } from '../../models/movimiento.model';
import { Producto } from '../../models/producto.model';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-salidas',
  templateUrl: './salidas.component.html',
  styleUrls: ['./salidas.component.scss'],
  standalone: false,
})
export class SalidasComponent implements OnInit, AfterViewInit {
  salidas: Movimiento[] = [];
  productos: Producto[] = [];

  @ViewChild('modalSalidaRef', { static: false }) modalElementRef!: ElementRef;
  modalSalida!: Modal;

  animaciones: { [key: string]: 'agregado' | 'editado' | 'eliminado' } = {};

  nuevaSalida: Movimiento = {
    tipo: 'salida',
    cantidad: 0,
    lote: '',
    producto: '',
    fecha: new Date(),
    observaciones: ''
  };

  salidaEditando: Movimiento = {
    tipo: 'salida',
    cantidad: 0,
    lote: '',
    producto: '',
    fecha: new Date(),
    observaciones: ''
  };

  private isBrowser: boolean = typeof window !== 'undefined';

  constructor(
    private movimientoService: MovimientoService,
    private productoService: ProductoService
  ) { }

  ngOnInit(): void {
    this.obtenerSalidas();
    this.obtenerProductos();
  }

  ngAfterViewInit(): void {
    if (this.modalElementRef) {
      this.modalSalida = new Modal(this.modalElementRef.nativeElement);
    }
  }

  obtenerSalidas(): void {
    this.movimientoService.getMovimientos().subscribe(data => {
      this.salidas = data.filter(m => m.tipo === 'salida');
    });
  }

  obtenerProductos(): void {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  obtenerNombreProducto(producto: string | { _id: string; nombre?: string }): string {
    const id = typeof producto === 'string' ? producto : producto._id;
    const prod = this.productos.find(p => p._id === id);
    return prod ? prod.nombre : 'Producto no encontrado';
  }


  agregarSalida(): void {
    this.salidaEditando.tipo = 'salida';
    this.salidaEditando.fecha = new Date();
    if (!this.salidaEditando.observaciones?.trim()) {
      this.salidaEditando.observaciones = 'Sin observaciones';
    }

    if (typeof this.salidaEditando.producto === 'object' && '_id' in this.salidaEditando.producto) {
      this.salidaEditando.producto = (this.salidaEditando.producto as any)._id;
    }

    console.log('📦 Objeto que se enviará:', this.salidaEditando);

    this.movimientoService.agregarMovimiento(this.salidaEditando).subscribe((salidaAgregada) => {
      this.obtenerSalidas();
      this.animaciones[salidaAgregada._id!] = 'agregado';
      this.removerAnimacion(salidaAgregada._id!);
      this.mostrarToast('Salida agregada exitosamente!');
      this.resetearFormulario();
      this.modalSalida.hide();
    });
  }

  abrirModalAgregar(): void {
  this.resetearFormulario();
  this.modalSalida.show();
}


  abrirModalEditar(salida: Movimiento): void {
    this.salidaEditando = { ...salida };
    this.modalSalida.show();
  }

  editarSalida(): void {
    if (!this.salidaEditando._id) return;

    if (typeof this.salidaEditando.producto === 'object' && '_id' in this.salidaEditando.producto) {
      this.salidaEditando.producto = (this.salidaEditando.producto as any)._id;
    }

    this.movimientoService.editarMovimiento(this.salidaEditando).subscribe(() => {
      this.obtenerSalidas();
      this.animaciones[this.salidaEditando._id!] = 'editado';
      this.removerAnimacion(this.salidaEditando._id!);
      this.mostrarToast('Salida editada exitosamente!');
      this.modalSalida.hide();
    });
  }

  eliminarSalida(id: string): void {
    if (confirm('¿Estás seguro de eliminar esta salida?')) {
      this.animaciones[id] = 'eliminado';
      setTimeout(() => {
        this.movimientoService.eliminarMovimiento(id).subscribe(() => {
          this.obtenerSalidas();
          this.mostrarToast('¡Salida eliminada exitosamente!');
        });
      }, 500);
    }
  }

  resetearFormulario(): void {
    this.salidaEditando = {
      tipo: 'salida',
      cantidad: 0,
      lote: '',
      producto: '',
      fecha: new Date(),
      observaciones: ''
    };
  }


  removerAnimacion(id: string): void {
    setTimeout(() => delete this.animaciones[id], 1500);
  }

  mostrarToast(mensaje: string): void {
    if (this.isBrowser) {
      const toastEl = document.getElementById('liveToast');
      const toastMsg = document.getElementById('toastMsg');
      if (toastEl && toastMsg) {
        toastMsg.textContent = mensaje;
        import('bootstrap').then((bootstrap: any) => {
          const toast = new bootstrap.Toast(toastEl);
          toast.show();
        });
      }
    }
  }
}
