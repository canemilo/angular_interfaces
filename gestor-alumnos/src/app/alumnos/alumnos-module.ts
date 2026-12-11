import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPage } from './pages/main-page/main-page';
import { Lista } from './components/lista/lista';
import { Formulario } from './components/formulario/formulario';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [MainPage, Lista, Formulario],
  imports: [CommonModule,FormsModule],
  exports: [MainPage],
})
export class AlumnosModule {}
