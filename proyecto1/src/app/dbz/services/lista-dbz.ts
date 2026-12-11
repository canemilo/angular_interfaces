import { Injectable } from '@angular/core';
import { EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';

@Injectable({providedIn: 'root'})
export class listService {
  constructor() { }

  @Input()
  public listaPersonajes: Personaje[] = [
    {
      id: '',
      nombre: 'Trunks',
      fuerza: 7000
    },
    {
      id: '',
      nombre: 'Freezer',
      fuerza: 90000
    }
  ];

  @Output()
  public onDelete: EventEmitter<string> = new EventEmitter();

  public onDeletePersonaje(id: string): void {
    this.onDelete.emit(id);
  }
}
