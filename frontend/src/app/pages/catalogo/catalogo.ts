import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo implements OnInit, OnDestroy {

  productos: any[] = [];
  productosFiltrados: any[] = [];

  busqueda = '';
  categoriaSeleccionada = 'TODOS';

  categorias: string[] = [
    'TODOS',
    'FIGURAS',
    'ACCESORIOS',
    'POSTERS',
    'LLAVEROS',
    'OFERTAS',
    'PULSERAS',
    'COLLARES',
    'CORREAS',
    'TAZAS',
    'PELUCHES',
    'POLOS',
    'CASACAS',
    'PANTALONES'
  ];

  banners = [
    {
      imagen: '/BANNER1.jpg',
      titulo: 'CATÁLOGO ANIME XTREMO',
      texto: 'ENCUENTRA FIGURAS COLECCIONABLES Y TODO OTAKU EN UN SOLO LUGAR'
    },
    {
      imagen: '/BANNER2.jpg',
      titulo: 'COLECCIONES QUE IMPACTAN',
      texto: 'DESCUBRE PRODUCTOS ÚNICOS PARA TU COLECCIÓN ANIME'
    },
    {
      imagen: '/BANNER3.jpg',
      titulo: 'PRODUCTOS Y OFERTAS INCREÍBLES',
      texto: 'EXPLORA TODO NUESTRO CATÁLOGO CON EL MEJOR ESTILO OTAKU'
    }
  ];

  bannerActual = 0;
  intervaloBanner: any;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.iniciarSlider();
  }

  ngOnDestroy(): void {
    if (this.intervaloBanner) {
      clearInterval(this.intervaloBanner);
    }
  }

  cargarProductos(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.productosFiltrados = data;
      },
      error: (error) => {
        console.log('Error al cargar catálogo:', error);
      }
    });
  }

  iniciarSlider(): void {
    this.intervaloBanner = setInterval(() => {
      this.bannerActual = (this.bannerActual + 1) % this.banners.length;
    }, 4000);
  }

  cambiarBanner(index: number): void {
    this.bannerActual = index;
  }

  siguienteBanner(): void {
    this.bannerActual = (this.bannerActual + 1) % this.banners.length;
  }

  anteriorBanner(): void {
    this.bannerActual = (this.bannerActual - 1 + this.banners.length) % this.banners.length;
  }

  filtrarProductos(): void {
    let lista = [...this.productos];

    if (this.categoriaSeleccionada !== 'TODOS') {
      if (this.categoriaSeleccionada === 'OFERTAS') {
        lista = lista.filter(p => p.oferta === true);
      } else {
        lista = lista.filter(
          p => p.categoria?.toLowerCase() === this.categoriaSeleccionada.toLowerCase()
        );
      }
    }

    if (this.busqueda.trim() !== '') {
      lista = lista.filter(p =>
        p.nombre?.toLowerCase().includes(this.busqueda.toLowerCase()) ||
        p.descripcion?.toLowerCase().includes(this.busqueda.toLowerCase())
      );
    }

    this.productosFiltrados = lista;
  }

  seleccionarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    this.filtrarProductos();
  }

  agregar(nombre: string, precio: number, imagen: string): void {
    const producto = {
      nombre,
      precio,
      imagen,
      cantidad: 1
    };

    this.carritoService.agregarProducto(producto);
    alert('Producto agregado al carrito');
  }

  getImagenUrl(ruta: string): string {
    if (!ruta) return '';
    if (ruta.startsWith('http')) return ruta;
    if (ruta.startsWith('/uploads')) return `http://localhost:3000${ruta}`;
    return ruta;
  }
}