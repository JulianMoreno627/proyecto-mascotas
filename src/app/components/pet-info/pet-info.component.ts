import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-pet-info',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pet-info.component.html',
  styleUrls: ['./pet-info.component.scss']
})
export class PetInfoComponent {
  petForm: FormGroup;
  petPhotoPreview: string | ArrayBuffer | null = null;
  isEditing = false;
  currentPetId: string | null = null;
  pets: any[] = [];

  constructor(private fb: FormBuilder) {
    this.petForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(30)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(30)]],
      breed: ['', Validators.required],
      description: ['', Validators.maxLength(200)],
      photo: [null]
    });

    this.loadPets();
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.petForm.patchValue({ photo: file });
      this.petForm.get('photo')?.updateValueAndValidity();

      const reader = new FileReader();
      reader.onload = () => {
        this.petPhotoPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  savePet(): void {
    if (this.petForm.valid) {
      const petData = {
        id: this.currentPetId || this.generateId(),
        ...this.petForm.value,
        photoUrl: this.petPhotoPreview || 'assets/images/default-pet.png',
        createdAt: new Date().toISOString()
      };

      if (this.currentPetId) {
        const index = this.pets.findIndex(p => p.id === this.currentPetId);
        this.pets[index] = petData;
      } else {
        this.pets.push(petData);
      }

      this.saveToLocalStorage();
      this.resetForm();
    }
  }

  editPet(pet: any): void {
    this.currentPetId = pet.id;
    this.petForm.patchValue({
      name: pet.name,
      age: pet.age,
      breed: pet.breed,
      description: pet.description
    });
    this.petPhotoPreview = pet.photoUrl;
    this.isEditing = true;
  }

  deletePet(petId: string): void {
    this.pets = this.pets.filter(pet => pet.id !== petId);
    this.saveToLocalStorage();
  }

  newPet(): void {
    this.resetForm();
    this.isEditing = true;
    this.currentPetId = null;
  }

  resetForm(): void {
    this.petForm.reset();
    this.petPhotoPreview = null;
    this.isEditing = false;
    this.currentPetId = null;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 11);
  }

  private loadPets(): void {
    const savedPets = localStorage.getItem('petsData');
    this.pets = savedPets ? JSON.parse(savedPets) : [];
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('petsData', JSON.stringify(this.pets));
  }
}