import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features = [
    {
      icon: 'fa-paw',
      title: 'Cuidado Integral',
      description: 'Todo lo que necesitas para el bienestar de tu mascota'
    },
    {
      icon: 'fa-truck-fast',
      title: 'Entrega Rápida',
      description: 'Recibe tus productos en menos de 24 horas'
    },
    {
      icon: 'fa-shield-heart',
      title: 'Asesoría Veterinaria',
      description: 'Profesionales disponibles para resolver tus dudas'
    }
  ];

  testimonials = [
    {
      name: 'María González',
      text: 'Encontré los mejores productos para mi perro a precios increíbles',
      pet: 'Golden Retriever'
    },
    {
      name: 'Carlos Martínez',
      text: 'La asesoría veterinaria en línea me salvó cuando mi gato se enfermó',
      pet: 'Gato Siamés'
    }
  ];
}