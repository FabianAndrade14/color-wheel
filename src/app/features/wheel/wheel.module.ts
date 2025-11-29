import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WheelPageComponent } from './pages/wheel-page/wheel-page.component';
import { WheelCanvasComponent } from './components/wheel-canvas/wheel-canvas.component';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from 'src/app/shared/shared.module';

const routes: Routes = [{ path: '', component: WheelPageComponent }];

@NgModule({
  declarations: [WheelPageComponent, WheelCanvasComponent],
  imports: [CommonModule, SharedModule, RouterModule.forChild(routes)]
})
export class WheelModule {}
