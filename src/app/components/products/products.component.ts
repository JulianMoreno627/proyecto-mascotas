import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
  // Ruta base para las imágenes
  readonly imageBasePath = 'julian-pets/src/assets/images';
  
  products = [
    {
      id: 1,
      name: 'Collar para mascotas',
      price: 24.99,
      description: 'Collar ajustable con placa de identificación',
      color: 'Rojo, Azul, Verde',
      imageFile: 'Collar.jpg',
      category: 'Accesorios'
    },
    {
      id: 2,
      name: 'Comida premium',
      price: 12.50,
      description: 'Alimento balanceado para perros adultos',
      imageFile: 'Concentrado.jpg',
      category: 'Alimentos'
    },
    {
      id: 3,
      name: 'Cepillo profesional',
      price: 8.75,
      description: 'Cepillo de cerdas suaves para cuidado del pelaje',
      color: 'Negro',
      imageFile: 'Cepillo.jpg',
      category: 'Cuidado'
    }
  ];

  constructor(private cartService: CartService) {}

  // Método para obtener la ruta completa de la imagen
  getImagePath(imageFile: string): string {
    return `${this.imageBasePath}${imageFile}`;
  }

  // Método para manejar errores de imágenes
  handleImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = 'assets/images/placeholder.jpg';
    imgElement.alt = 'Imagen no disponible';
    imgElement.classList.add('img-error');
  }

  // Método para agregar productos al carrito
  addToCart(product: any): void {
    this.cartService.addToCart(product);
    console.log(`${product.name} agregado al carrito`);
  }
}