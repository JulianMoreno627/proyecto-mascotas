import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // O 'platform' para singleton global
})
export class PetService {
  // Implementación del servicio
  private pets: any[] = [];

  addPet(pet: any) {
    this.pets.push(pet);
  }

  getPets() {
    return this.pets;
  }

  // Otros métodos del servicio...
}