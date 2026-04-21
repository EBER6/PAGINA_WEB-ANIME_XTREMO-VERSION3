import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto implements OnInit, OnDestroy {

  nombre = '';
  correo = '';
  asunto = '';
  mensaje = '';

  banners = [
    {
      imagen: '/BANNER1.jpg',
      titulo: 'CONTÁCTANOS',
      texto: 'ESTAMOS LISTOS PARA AYUDARTE CON TUS PEDIDOS Y CONSULTAS'
    },
    {
      imagen: '/BANNER2.jpg',
      titulo: 'UBÍCANOS FÁCILMENTE',
      texto: 'CONOCE NUESTRA UBICACIÓN Y CONTÁCTANOS RÁPIDO'
    },
    {
      imagen: '/BANNER3.jpg',
      titulo: 'ANIME XTREMO',
      texto: 'ATENCIÓN RÁPIDA PARA TODOS LOS FANS DEL ANIME'
    }
  ];

  bannerActual = 0;
  intervaloBanner: any;

  ngOnInit(): void {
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

  enviarFormulario(): void {
    if (!this.nombre || !this.correo || !this.asunto || !this.mensaje) {
      alert('Completa todos los campos');
      return;
    }

    alert('Mensaje enviado correctamente');
    this.nombre = '';
    this.correo = '';
    this.asunto = '';
    this.mensaje = '';
  }
}