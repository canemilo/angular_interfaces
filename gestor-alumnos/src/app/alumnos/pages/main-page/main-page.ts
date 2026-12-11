import { Component } from '@angular/core';
import { Alumno } from '../../interfaces/alumno.interface';
@Component({
  selector: 'app-alumnos-main-page',
  standalone: false,
  styleUrl: './main-page.css',
  templateUrl: './main-page.html',
})
export class MainPage {

public mostrarLista:boolean=true;

public alumnos:Alumno[]=[

    { id: '1', nombre: 'Canela', nota: 8 },
    { id: '2', nombre: 'Bimbi', nota: 4 },
    { id: '3', nombre: 'Milo', nota: 6 },




];


mostrarAlumnosLista():void{
this.mostrarLista = !this.mostrarLista;
}


agregarAlumno(alumno:Alumno):void{
  this.alumnos.push({...alumno,id:String(Date.now())})
}


eliminarAlumno(index:number):void{
  this.alumnos.splice(index,1);
}

}
