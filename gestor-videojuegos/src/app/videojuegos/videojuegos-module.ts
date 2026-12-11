import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPage } from './pages/main-page/main-page';
import { Lista } from './components/lista/lista';
import { AddVideojuego } from './components/add-videojuego/add-videojuego';
import { Form, FormsModule } from '@angular/forms';
@NgModule({
  declarations: [MainPage, Lista, AddVideojuego],
  imports: [CommonModule,FormsModule],
  exports: [MainPage]
})
export class VideojuegosModule {}
