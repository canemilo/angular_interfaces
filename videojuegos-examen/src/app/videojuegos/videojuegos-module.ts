import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lista } from './components/lista/lista';
import { AddVideojuego } from './components/add-videojuego/add-videojuego';
import { MainPage } from './pages/main-page/main-page';
import { Form, FormsModule } from '@angular/forms';
@NgModule({
  declarations: [Lista, AddVideojuego, MainPage],
  imports: [CommonModule,FormsModule],
  exports:[MainPage],
})
export class VideojuegosModule {}
