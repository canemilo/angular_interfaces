import { Component, Input } from '@angular/core';
import { Videojuego } from '../../interfaces/videojuego.interface';

@Component({
  selector: 'app-lista',
  standalone: false,
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {

@Input() public videojuegos: Videojuego[] =[];





}
