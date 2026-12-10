import { Component, EventEmitter, Output } from '@angular/core';
import { Alumno } from '../../interfaces/alumno.interface';
@Component({
  selector: 'app-alumnos-formulario',
  standalone: false,
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  @Output() public onNuevoAlumno = new EventEmitter<Alumno>();

  public alumno: Alumno = { id: '', nombre: '', nota: 0 };

  agregar(): void {
    if (this.alumno.nombre.trim().length === 0) return;

    this.onNuevoAlumno.emit({ ...this.alumno });     // ver Paso 14
    this.alumno = { id: '', nombre: '', nota: 0 };   // limpia el formulario
  }
}
