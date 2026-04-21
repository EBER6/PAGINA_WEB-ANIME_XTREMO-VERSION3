import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito implements OnInit, OnDestroy {
  productos: any[] = [];

  banners = [
    {
      imagen: '/BANNER1.jpg',
      titulo: 'TU CARRITO ANIME XTREMO',
      texto: 'REVISA TUS PRODUCTOS ANTES DE CONTINUAR CON TU COMPRA'
    },
    {
      imagen: '/BANNER2.jpg',
      titulo: 'LISTO PARA COMPRAR',
      texto: 'CONFIRMA TUS PRODUCTOS Y PASA AL PAGO EN LÍNEA'
    },
    {
      imagen: '/BANNER3.jpg',
      titulo: 'FINALIZA TU PEDIDO',
      texto: 'ASEGURA TUS FIGURAS, POLOS Y ACCESORIOS FAVORITOS'
    }
  ];

  bannerActual = 0;
  intervaloBanner: any;

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.actualizarCarrito();
    this.iniciarSlider();
  }

  ngOnDestroy(): void {
    if (this.intervaloBanner) {
      clearInterval(this.intervaloBanner);
    }
  }

  actualizarCarrito(): void {
    this.productos = this.carritoService.obtenerCarrito();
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

  eliminar(index: number): void {
    this.carritoService.eliminarProducto(index);
    this.actualizarCarrito();
  }

  vaciar(): void {
    this.carritoService.vaciarCarrito();
    this.actualizarCarrito();
  }

  get total(): number {
    return this.productos.reduce((acc, p) => acc + Number(p.precio), 0);
  }

  irAPago(): void {
    alert('Aquí irá la pasarela de pago en línea');
    // luego aquí lo conectamos con tu pago en línea real
    // this.router.navigate(['/pago']);
  }

  getImagenUrl(ruta: string): string {
    if (!ruta) return '';
    if (ruta.startsWith('http')) return ruta;
    if (ruta.startsWith('/uploads')) return `http://localhost:3000${ruta}`;
    return `http://localhost:3000/${ruta}`;
  }
}