import { Component } from '@angular/core';
import { Videojuego } from '../../interfaces/videojuego.interface';
import { VideojuegosService } from '../../services/videojuegos-service';

@Component({
  selector: 'app-main-page',
  standalone: false,
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {

  constructor(private videojuegosService: VideojuegosService) {}

  get videojuegos(): Videojuego[] {
    return [...this.videojuegosService.videojuegos];
  }
  agregarVideojuego(videojuego:Videojuego):void{
    this.videojuegosService.agregar(videojuego);
  }
}
