import { Injectable } from '@angular/core';
import {v4 as uuid } from 'uuid';
import { Videojuego } from '../interfaces/videojuego.interface';

//@Injectable --> marca la clase como algo que Angular puede inyectar en otros sitios.
@Injectable({ providedIn: 'root' })
export class VideojuegosService {


  public videojuegos: Videojuego[] = [
    { id: uuid(), nombre: 'Minecraft',             precio: 25 },
    { id: uuid(), nombre: 'GTA V',                 precio: 30 },
    { id: uuid(), nombre: 'Terraria',              precio: 10 },
    { id: uuid(), nombre: 'Red Dead Redemption 2', precio: 60 },
  ];
  agregar(videojuego: Videojuego): void {
    this.videojuegos.push({ ...videojuego, id: uuid() });
  }

}
