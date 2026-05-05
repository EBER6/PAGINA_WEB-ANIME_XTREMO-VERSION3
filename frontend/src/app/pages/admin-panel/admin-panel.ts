import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css'
})
export class AdminPanel implements OnInit {

  productos: any[] = [];
  mensaje = '';
  editando = false;
  idEditando = '';

  tiposProducto: string[] = [
    'FIGURAS',
    'POLOS',
    'ACCESORIOS',
    'POSTERS',
    'LLAVEROS',
    'PULSERAS',
    'COLLARES',
    'CORREAS',
    'TASAS',
    'PELUCHES',
    'CASACAS',
    'PANTALONES'
  ];

  nuevoTipo = '';

  producto = {
    nombre: '',
    precio: 0,
    categoria: '',
    descripcion: '',
    oferta: false,
    imagen: ''
  };

  imagenSeleccionada: File | null = null;
  vistaPrevia = '';

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: () => {
        this.mensaje = 'Error al cargar productos';
      }
    });
  }

  seleccionarImagen(event: any) {
    const archivo = event.target.files[0];

    if (archivo) {
      this.imagenSeleccionada = archivo;

      const reader = new FileReader();
      reader.onload = () => {
        this.vistaPrevia = reader.result as string;
      };
      reader.readAsDataURL(archivo);
    }
  }

  guardarProducto() {
    if (!this.producto.nombre || !this.producto.precio || !this.producto.categoria) {
      this.mensaje = 'Completa nombre, precio y tipo de producto';
      return;
    }

    if (this.imagenSeleccionada) {
      this.productoService.subirImagen(this.imagenSeleccionada).subscribe({
        next: (res) => {
          this.producto.imagen = res.url || res.imagen || res.ruta;
          this.guardarDatosProducto();
        },
        error: () => {
          this.mensaje = 'Error al subir imagen';
        }
      });
    } else {
      this.guardarDatosProducto();
    }
  }

  guardarDatosProducto() {
    if (this.editando) {
      this.productoService.actualizarProducto(this.idEditando, this.producto).subscribe({
        next: () => {
          this.mensaje = 'Producto actualizado correctamente';
          this.cancelarEdicion();
          this.cargarProductos();
        },
        error: () => {
          this.mensaje = 'Error al actualizar producto';
        }
      });
    } else {
      this.productoService.agregarProducto(this.producto).subscribe({
        next: () => {
          this.mensaje = 'Producto agregado correctamente';
          this.limpiarFormulario();
          this.cargarProductos();
        },
        error: () => {
          this.mensaje = 'Error al agregar producto';
        }
      });
    }
  }

  editarProducto(p: any) {
    this.editando = true;
    this.idEditando = p._id;

    this.producto = {
      nombre: p.nombre,
      precio: p.precio,
      categoria: p.categoria,
      descripcion: p.descripcion,
      oferta: p.oferta,
      imagen: p.imagen
    };

    this.vistaPrevia = this.getImagenUrl(p.imagen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminarProducto(id: string) {
    const confirmar = confirm('¿Seguro que deseas eliminar este producto?');

    if (!confirmar) return;

    this.productoService.eliminarProducto(id).subscribe({
      next: () => {
        this.mensaje = 'Producto eliminado correctamente';
        this.cargarProductos();
      },
      error: () => {
        this.mensaje = 'Error al eliminar producto';
      }
    });
  }

  cambiarOferta(p: any) {
    const productoActualizado = {
      ...p,
      oferta: !p.oferta
    };

    this.productoService.actualizarProducto(p._id, productoActualizado).subscribe({
      next: () => {
        this.mensaje = 'Estado de oferta actualizado';
        this.cargarProductos();
      },
      error: () => {
        this.mensaje = 'Error al cambiar oferta';
      }
    });
  }

  agregarTipoProducto() {
    const tipo = this.nuevoTipo.trim().toUpperCase();

    if (!tipo) return;

    if (this.tiposProducto.includes(tipo)) {
      this.mensaje = 'Ese tipo de producto ya existe';
      return;
    }

    this.tiposProducto.push(tipo);
    this.nuevoTipo = '';
    this.mensaje = 'Tipo de producto agregado';
  }

  eliminarTipoProducto(tipo: string) {
    this.tiposProducto = this.tiposProducto.filter(t => t !== tipo);

    if (this.producto.categoria === tipo) {
      this.producto.categoria = '';
    }

    this.mensaje = 'Tipo de producto eliminado';
  }

  cancelarEdicion() {
    this.editando = false;
    this.idEditando = '';
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.producto = {
      nombre: '',
      precio: 0,
      categoria: '',
      descripcion: '',
      oferta: false,
      imagen: ''
    };

    this.imagenSeleccionada = null;
    this.vistaPrevia = '';
  }

  getImagenUrl(ruta: string): string {
    if (!ruta) return '';
    if (ruta.startsWith('http')) return ruta;
    if (ruta.startsWith('/uploads')) return `http://localhost:3000${ruta}`;
    return ruta;
  }
}