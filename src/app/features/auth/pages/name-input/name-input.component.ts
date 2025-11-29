import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-name-input',
  templateUrl: './name-input.component.html',
  styleUrls: ['./name-input.component.scss']
})
export class NameInputComponent {
  name = '';

  constructor(private router: Router) {}

  start() {
    if (!this.name.trim()) return;
    this.router.navigate(['/wheel'], { state: { name: this.name } });
  }
}
