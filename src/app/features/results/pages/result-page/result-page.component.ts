import { Component } from '@angular/core';
import { SpinsService } from 'src/app/core/services/spins.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-results-page',
  templateUrl: './result-page.component.html'
})
export class ResultsPageComponent {
  spins$: Observable<any[]>;
  constructor(private spinsService: SpinsService) {
    this.spins$ = this.spinsService.getLastSpins(50);
  }
}
