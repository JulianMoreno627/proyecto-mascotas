import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  fullContent?: string;
  date: Date;
  image?: string;
  type: 'news' | 'lost';
  contact?: string;
  phone?: string;
  location?: string;
  petName?: string;
  breed?: string;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent {
  activeTab: 'news' | 'lost' = 'news';
  searchTerm = '';
  showLostPetForm = false;
  selectedNewsItem: NewsItem | null = null;

  newLostPet = {
    title: '',
    petName: '',
    breed: '',
    content: '',
    location: '',
    contact: '',
    phone: '',
    image: ''
  };

  newsItems: NewsItem[] = [
    {
      id: 1,
      title: 'Nueva línea de alimentos orgánicos',
      content: 'Presentamos nuestra nueva línea de alimentos 100% orgánicos para mascotas con ingredientes naturales.',
      fullContent: 'Nuestra nueva línea de alimentos orgánicos para mascotas contiene ingredientes 100% naturales, sin conservantes artificiales. Ideal para mascotas con estómagos sensibles. Proximamente disponible en nuestra tienda en linea. ¡Ven y descubre los beneficios para la salud de tu mascota!',
      date: new Date('2025-06-5'),
      image: 'assets/images/Concetrado-Organico.jpg',
      type: 'news'
    },
    {
      id: 2,
      title: 'Próximo lanzamiento: Juguetes interactivos',
      content: 'En los próximos meses lanzaremos nuestra línea de juguetes interactivos para mascotas.',
      fullContent: 'Estamos emocionados de anunciar nuestra nueva línea de juguetes interactivos que ayudarán a mantener a tu mascota entretenida y activa. Podra ser controlado por dispositivos moviles ademas de incluir varios aspectos que proximamente daremos mas información . ¡Mantente atento para el lanzamiento oficial!',
      date: new Date('2025-08-20'),
      image: 'assets/images/juguete-inteligente.jpg',
      type: 'news'
    },
    {
      id: 3,
      title: 'Luna - Gata perdida afuera del NovaCentro ',
      content: 'Luna, gata siamesa de 1 año, desapareció cerca del Barrio El Prado.',
      fullContent: 'Luna es una gata siamesa de 1 año, color beage con la cara manchadade negro y sus ojos de color azul. Desapareció el 10 de mayo cerca del parque infantil. Lleva un collar rojo con campanita. Es tímida pero cariñosa. Por favor contactar si tiene alguna información.',
      date: new Date('2025-05-10'),
      image: 'assets/images/Gata-Siames-OjosAzules.JPG',
      type: 'lost',
      contact: 'dueno.luna@gmail.com',
      phone: '+57 310 555 1234',
      location: 'Novacentro, Centro de la Ciudad',
      petName: 'Luna',
      breed: 'Siamesa'
    }
  ];

  get filteredItems(): NewsItem[] {
    return this.newsItems
      .filter(item => item.type === this.activeTab)
      .filter(item => 
        item.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.content.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (item.type === 'lost' && item.petName?.toLowerCase().includes(this.searchTerm.toLowerCase()))
      );
  }

  switchTab(tab: 'news' | 'lost'): void {
    this.activeTab = tab;
    this.searchTerm = '';
    this.showLostPetForm = false;
    this.selectedNewsItem = null;
  }

  showDetails(item: NewsItem): void {
    this.selectedNewsItem = item;
  }

  backToList(): void {
    this.selectedNewsItem = null;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.newLostPet.image = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  submitLostPet(): void {
    const newItem: NewsItem = {
      id: this.newsItems.length + 1,
      title: this.newLostPet.title,
      petName: this.newLostPet.petName,
      breed: this.newLostPet.breed,
      content: this.newLostPet.content,
      fullContent: this.newLostPet.content,
      date: new Date(),
      image: this.newLostPet.image,
      type: 'lost',
      contact: this.newLostPet.contact,
      phone: this.newLostPet.phone,
      location: this.newLostPet.location
    };

    this.newsItems.unshift(newItem);
    this.resetLostPetForm();
    this.activeTab = 'lost';
  }

  private resetLostPetForm(): void {
    this.newLostPet = {
      title: '',
      petName: '',
      breed: '',
      content: '',
      location: '',
      contact: '',
      phone: '',
      image: ''
    };
    this.showLostPetForm = false;
  }
}