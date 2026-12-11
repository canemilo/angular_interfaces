import { Component } from '@angular/core';
import { DBZService } from '../services/dbz-services';
import { Personaje } from '../interfaces/personaje.interfaces';

@Component({
  selector: 'app-dbz-main-pages',
  standalone: false,
  templateUrl: 'main-pages.html'
})
export class MainPageComponent {
  constructor(
    private dbzService: DBZService
  ) {}

  public onDeletePersonaje(id: string): void {
    this.dbzService.onDeletePersonajeById(id);
  }

  get personajes():Personaje[] {
    return this.dbzService.personajes;
  }

  onDeletePersonajeB(id: string): void {
    this.dbzService.onDeletePersonajeById(id);
  }
  onNewPersonaje(personaje: Personaje): void {
    this.dbzService.addPersonaje(personaje);
  }

}
