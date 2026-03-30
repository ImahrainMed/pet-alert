import {Component, OnInit} from '@angular/core';
import {Pet} from '../../models/pet';
import {Pets as PetsService} from '../../services/pets';
@Component({
  selector: 'app-pets',
  imports: [],
  templateUrl: './pets.html',
  styleUrl: './pets.scss',
})
export class Pets implements OnInit{
  pets: Pet[] = [];
  loading = false;
  error = '';

  constructor(private petsService: PetsService) {
  }

  ngOnInit() {
    this.getPets();
  }

  getPets(): void {
    this.loading = true;
    this.petsService.getData().subscribe({
      next: (data) => {
        this.pets = data['member'] ?? data['hydra:member'] ?? data;
        this.loading = false;
        console.log(data)
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
        console.log(err);
      }
    })
  }
}
