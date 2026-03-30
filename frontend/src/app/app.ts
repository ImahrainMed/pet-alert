import {Component, NgModule, signal} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {AlertCreate} from './components/alert-create/alert-create';
import {HttpClient} from '@angular/common/http';
import {Pets} from './components/pets/pets';
import {NgbNav, NgbNavItem, NgbNavLink} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AlertCreate, Pets, NgbNavItem, NgbNavLink, NgbNav, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected readonly title = signal('frontend');
}
