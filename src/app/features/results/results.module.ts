import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ResultsPageComponent } from './pages/result-page/result-page.component';
import { SharedModule } from 'src/app/shared/shared.module';

const routes: Routes = [{ path: '', component: ResultsPageComponent }];

@NgModule({
  declarations: [ResultsPageComponent],
  imports: [CommonModule, SharedModule, RouterModule.forChild(routes)]
})
export class ResultsModule {}
