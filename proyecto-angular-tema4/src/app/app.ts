import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContadorComponent } from './contador/contador';


import { Heroe } from './heroes/heroe/heroe';
import { Lista } from './listas/lista/lista';
import { Centro } from './centros/centro/centro';

@Component({
  selector: 'app-root',
  imports: [ContadorComponent, Heroe, Lista, Centro],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public title = " Daniel Garrido";












}


