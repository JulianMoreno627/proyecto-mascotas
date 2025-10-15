import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {
  // Implementación del servicio
  private locations: any[] = [];

  addLocation(location: any) {
    this.locations.push(location);
  }

  getLocations() {
    return this.locations;
  }

  // Otros métodos del servicio...
}