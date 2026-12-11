import { Component, EventEmitter, Output } from '@angular/core';
import { Videojuego } from '../../interfaces/videojuego.interface';

@Component({
  selector: 'app-add-videojuego',
  standalone: false,
  templateUrl: './add-videojuego.html',
  styleUrl: './add-videojuego.css',
})
export class AddVideojuego {

  @Output() public onNuevoVideojuego = new EventEmitter<Videojuego>();

  public nombre: string = '';
  public precio: number | null = null;
  public error: string = '';

  agregar(): void {
    // Validaciones
    if (this.nombre.trim().length === 0) {
      this.error = 'El nombre no puede estar vacío';
      return;
    }
    if (this.precio === null || this.precio === undefined || this.precio < 0) {
      this.error = 'El precio no puede estar vacío ni ser negativo';
      return;
    }

    // Emitir un objeto NUEVO (no una referencia a las propiedades del formulario)
    this.onNuevoVideojuego.emit({
      id: '',                       // el id lo pone el servicio
      nombre: this.nombre.trim(),
      precio: this.precio,
    });

    // Limpiar el formulario
    this.nombre = '';
    this.precio = null;
    this.error = '';
  }
}
