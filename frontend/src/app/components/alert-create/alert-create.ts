import { Component } from '@angular/core';
import {Alert} from '../../services/alert';

@Component({
  selector: 'app-alert-create',
  imports: [],
  templateUrl: './alert-create.html',
  styleUrl: './alert-create.scss',
})
export class AlertCreate {
  constructor(private alertService: Alert) {}

  submit() {
    this.alertService.createAlert({
      "location": "oujda",
      "description": "tag rex",
      "type": "lost",
      "status": "open",
      "createdAt": "2026-03-28T15:13:36.585Z",
      "Pet": "/api/pets/1"
    }).subscribe(res => {
      console.log('Alert created', res);
    });
  }
}
