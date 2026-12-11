import { Component } from '@angular/core';
import { Videojuego } from '../../interfaces/videojuego.interface';
import { VideojuegosService } from '../../services/videojuego.service';

// -> INYECCIÓN PRIVADA del servicio
@Component({
  selector: 'app-main-page',
  standalone: false,
  styleUrl: './main-page.css',
  templateUrl: './main-page.html',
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
