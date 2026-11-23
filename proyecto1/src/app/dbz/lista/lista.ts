import { Component, Input } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';

@Component({
  selector: 'dbz-lista',
  standalone: false,
  templateUrl: './lista.html',
})
export class ListaComponent {
  @Input()
  public listaPersonajes: Personaje[]=[{
    nombre:'Trunks',
    fuerza:7000
  }]
}
