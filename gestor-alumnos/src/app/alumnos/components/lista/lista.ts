import { Component,EventEmitter,Input, Output} from '@angular/core';
import { Alumno } from '../../interfaces/alumno.interface';
@Component({
  selector: 'app-alumnos-lista',
  standalone: false,
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
@Input() public alumnos : Alumno [] = [];

@Output() public onDelete = new EventEmitter<number>();


eliminar(index:number):void{
  this.onDelete.emit(index);
}

}
