import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CarritoService } from '../../services/carrito';
import { ProductoService } from '../../services/producto';

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css'
})
export class Ofertas implements OnInit, OnDestroy {

  productos: any[] = [];
  ofertas: any[] = [];

  banners = [
    {
      imagen: '/BANNER1.jpg',
      titulo: 'PRODUCTOS EN OFERTA',
      texto: 'APROVECHA LAS MEJORES OFERTAS DE ANIME XTREMO'
    },
    {
      imagen: '/BANNER2.jpg',
      titulo: 'OFERTAS IMPERDIBLES',
      texto: 'DESCUBRE TUS PRODUCTOS FAVORITOS CON EL MEJOR PRECIO'
    },
    {
      imagen: '/BANNER3.jpg',
      titulo: 'PROMOCIONES OTAKU',
      texto: 'ENCUENTRA FIGURAS, POLOS Y ACCESORIOS EN OFERTA'
    }
  ];

  bannerActual = 0;
  intervaloBanner: any;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.cargarOfertas();
    this.iniciarSlider();
  }

  ngOnDestroy(): void {
    if (this.intervaloBanner) {
      clearInterval(this.intervaloBanner);
    }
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

  cargarOfertas(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.ofertas = this.productos.filter(p => p.oferta === true);
      },
      error: (error) => {
        console.log('Error al cargar ofertas:', error);
      }
    });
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