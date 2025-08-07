import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CategoriaService } from './categoria.service';
import { Categoria } from '../../models/categoria.model';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.scss'], // usa .css o .scss según exista
  standalone: false // Esto permite usar NgModule como en tu caso
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  categoriaSeleccionada: Categoria = { nombre: '' };
  private isBrowser: boolean;

  constructor(
    private categoriaService: CategoriaService, // minúscula inicial por convención
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.obtenerCategorias();
  }

  obtenerCategorias(): void {
    this.categoriaService.getCategorias().subscribe((data: Categoria[]) => {
      this.categorias = data;
    });
  }

  abrirModalAgregar(): void {
    this.categoriaSeleccionada = { nombre: '' };
    this.mostrarModal();
  }

  abrirModalEditar(categoria: Categoria): void {
    this.categoriaSeleccionada = { ...categoria };
    this.mostrarModal();
  }

  mostrarModal(): void {
    if (this.isBrowser) {
      const modalElement = document.getElementById('modalCategoria');
      if (modalElement) {
        import('bootstrap').then((bootstrap: any) => {
          const modal = new bootstrap.Modal(modalElement);
          modal.show();
        });
      }
    }
  }

  guardarCategoria(): void {
    if (this.categoriaSeleccionada._id) {
      this.categoriaService
      this.categoriaService.editarCategoria(this.categoriaSeleccionada)
        .subscribe(() => {
          this.obtenerCategorias();
          this.mostrarToast('¡Categoría actualizada exitosamente!');
        });
    } else {
      this.categoriaService.agregarCategoria(this.categoriaSeleccionada)
        .subscribe(() => {
          this.obtenerCategorias();
          this.mostrarToast('¡Categoría agregada exitosamente!');
        });
    }
  }

  eliminarCategoria(id?: string): void {
    if (!id) return;
    if (!confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      return;
    }
    this.categoriaService.eliminarCategoria(id).subscribe(() => {
      this.obtenerCategorias();
      this.mostrarToast('¡Categoría eliminada exitosamente!');
    });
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

