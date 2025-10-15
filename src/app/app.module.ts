import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';

// Importación de servicios
import { PetService } from './services/pet.service';
import { GeolocationService } from './services/geolocation.service';

// Importación de componentes (si NO son standalone)
// Si tus componentes son standalone, NO los declares aquí

// Importación de rutas
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    // Solo componentes NO standalone
    // Si todos tus componentes son standalone, deja este array vacío
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    NgbModule,
    AppRoutingModule,
    RouterModule
  ],
  providers: [
    // Registro de servicios
    PetService,
    GeolocationService
    
    // Otros servicios que necesites inyectar
  ],
  bootstrap: [
    // Solo si tienes un componente NO standalone como raíz
    // Para componentes standalone, esto debe estar vacío
  ]
})
export class AppModule { }