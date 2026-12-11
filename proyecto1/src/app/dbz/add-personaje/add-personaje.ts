import { Component, EventEmitter, Output } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';

@Component({
  selector: 'dbz-add-personaje',
  standalone: false,
  templateUrl: './add-personaje.html',
})
export class AddPersonajeComponent {

  @Output()
  public onNewPersonaje: EventEmitter<Personaje> = new EventEmitter<Personaje>();

  public personaje: Personaje = {
    id: '',
    nombre: '',
    fuerza: 0
  };

  public emitPersonaje(): void {
    if (this.personaje.nombre.trim().length === 0) return;

    this.onNewPersonaje.emit({ ...this.personaje });

    this.personaje = {
      id: '',
      nombre: '',
      fuerza: 0
    };
  }
}
