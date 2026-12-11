import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';

@Component({
  selector: 'dbz-lista',
  standalone: false,
  templateUrl: './lista.html'
})
export class ListaComponent {
  @Input()
  public listaPersonajes: Personaje[] = [];

  @Output()
  public onDelete: EventEmitter<string> = new EventEmitter<string>();

  public emitDelete(id: string): void {
    if (!id) return;
    this.onDelete.emit(id);
  }
}
