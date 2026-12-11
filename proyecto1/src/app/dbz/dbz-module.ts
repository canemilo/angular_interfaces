import { MainPageComponent } from './pages/main-pages ';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListaComponent } from './lista/lista';
import { AddPersonajeComponent } from './add-personaje/add-personaje';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [MainPageComponent,ListaComponent,AddPersonajeComponent],
  exports: [MainPageComponent],
  imports: [CommonModule,FormsModule],
})
export class DbzModule {}
