import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wheel-page',
  templateUrl: './wheel-page.component.html',
  styleUrls: ['./wheel-page.component.scss']
})
export class WheelPageComponent {
  playerName = 'Jugador';

  constructor(private router: Router) {
    const state = this.router.getCurrentNavigation()?.extras?.state as any;
    this.playerName = state?.name ?? 'Jugador';
  }
}
