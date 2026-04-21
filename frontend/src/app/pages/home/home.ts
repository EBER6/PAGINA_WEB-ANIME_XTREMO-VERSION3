import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {

  productos: any[] = [];

  banners = [
    {
      imagen: '/BANNER1.jpg',
      titulo: 'BIENVENIDOS A ANIME XTREMO',
      texto: 'LA MEJOR TIENDA OTAKU CON FIGURAS, POLOS Y ACCESORIOS DE ANIME'
    },
    {
      imagen: '/BANNER2.jpg',
      titulo: 'COLECCIONES QUE IMPACTAN',
      texto: 'ENCUENTRA PRODUCTOS ÚNICOS PARA TU COLECCIÓN ANIME'
    },
    {
      imagen: '/BANNER3.jpg',
      titulo: 'PRODUCTOS Y OFERTAS INCREÍBLES',
      texto: 'DESCUBRE LO MEJOR DEL MUNDO OTAKU EN UN SOLO LUGAR'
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
        this.productos = data.slice(0, 5);
      },
      error: (error) => {
        console.log('Error al obtener productos:', error);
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