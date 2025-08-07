import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto.model';
import { ProductoService } from './producto.service';
import { Categoria } from '../../models/categoria.model';
import { CategoriaService } from '../categorias/categoria.service';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  standalone: false,
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  categorias: Categoria[] = [];
  private isBrowser: boolean = typeof window !== 'undefined';

  productoSeleccionado: Producto = {
    categoria: '',
    nombre: '',

  };

  // Filtros
  filtroCategoria: string = '';


  // Nuevo producto
  nuevoProducto: Producto = {
    categoria: '',
    nombre: '',
  };

  // Producto para edición
  productoEditando: Producto = {
    categoria: '',
    nombre: '',

  };

  animaciones: { [key: string]: 'agregado' | 'editado' | 'eliminado' } = {};

  constructor(private ProductoService: ProductoService,
    private CategoriaService: CategoriaService
  ) { }

  ngOnInit(): void {
    this.cargarProductos();
    this.obtenerCategorias();
    this.obtenerNombreCategoria = this.obtenerNombreCategoria.bind(this);

  }

  cargarProductos(): void {
    this.ProductoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }
  obtenerNombreCategoria(id: string): string {
    const categoria = this.categorias.find(cat => cat._id === id);
    return categoria ? categoria.nombre : 'Sin categoría';
  }

  obtenerCategorias(): void {
    this.CategoriaService.getCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  agregarProducto(): void {
    this.ProductoService.agregarProducto(this.nuevoProducto)
      .subscribe((productoAgregado) => {
        this.cargarProductos();
        this.animaciones[productoAgregado._id!] = 'agregado';
        this.resetearFormulario();
        this.mostrarToast('Producto agregado exitosamente!');
        this.removerAnimacion(productoAgregado._id!);
      });
  }

  eliminarProducto(id: string | undefined): void {
    if (!id) return;
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.animaciones[id] = 'eliminado';
      setTimeout(() => {
        this.ProductoService.eliminarProducto(id).subscribe({
          next: () => this.cargarProductos(),
          error: (err) => console.error('Error al eliminar:', err),
          complete: () => this.mostrarToast('¡Producto eliminado exitosamente!')
        });
      }, 500); // Esperamos a que termine animación de salida
    }
  }


  abrirModalEditar(producto: Producto): void {
    this.productoEditando = {
      ...producto,
    };
  }

  editarProducto(): void {
    if (!this.productoEditando._id) return;

    this.ProductoService.editarProducto(this.productoEditando).subscribe(() => {
      this.cargarProductos();
      this.animaciones[this.productoEditando._id!] = 'editado';
      this.removerAnimacion(this.productoEditando._id!);
      this.mostrarToast('Producto editado exitosamente!');
    });
  }


  resetearFormulario(): void {
    this.nuevoProducto = {
      categoria: '',
      nombre: '',
    };
  }


  removerAnimacion(id: string) {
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
