import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { environment } from '../environments/environment';
import { AppComponent } from './app.component';
import { ButtonComponent } from './shared/components/button/button.component';
import { CardComponent } from './shared/ui/card/card.component';
import { WheelCanvasComponent } from './features/wheel/components/wheel-canvas/wheel-canvas.component';
import { ResultsPageComponent } from './features/results/pages/result-page/result-page.component';
import { SharedModule } from './shared/shared.module';
import { FirebaseModule } from './core/firebase/firebase.module';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FirebaseModule,
    SharedModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
