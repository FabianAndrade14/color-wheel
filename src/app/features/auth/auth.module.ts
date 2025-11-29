import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NameInputComponent } from './pages/name-input/name-input.component';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from 'src/app/shared/shared.module';


const routes: Routes = [{ path: '', component: NameInputComponent }];

@NgModule({
  declarations: [NameInputComponent],
  imports: [CommonModule, FormsModule, SharedModule, RouterModule.forChild(routes)]
})
export class AuthModule {}
