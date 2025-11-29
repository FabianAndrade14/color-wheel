import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';
import { ButtonComponent } from './components/button/button.component';
import { CardComponent } from './ui/card/card.component';

@NgModule({
  declarations: [ButtonComponent, CardComponent],
  imports: [CommonModule, FormsModule],
  exports: [ButtonComponent, CardComponent, CommonModule, FormsModule]
})
export class SharedModule {}
