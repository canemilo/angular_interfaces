import { Injectable } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';
import { v4 as uuid } from 'uuid';

@Injectable({ providedIn: 'root' })
export class DBZService {
  public personajes: Personaje[] = [
    { id: uuid(), nombre: 'Krilin', fuerza: 500 },
    { id: uuid(), nombre: 'Goku', fuerza: 10000 },
    { id: uuid(), nombre: 'Satan', fuerza: 450 },
    { id: uuid(), nombre: 'Trunks', fuerza: 3000 },
    { id: uuid(), nombre: 'Vegeta', fuerza: 10000 }
  ];

  public addPersonaje(personaje: Personaje): void {
    const newPersonaje: Personaje = {
      id: uuid(),
      nombre: personaje.nombre,
      fuerza: personaje.fuerza
    };
        this.personajes.push(newPersonaje);
  }

 // public onDeletePersonaje(index: number): void {
   // const eliminado = this.personajes[index];
  //  if (!eliminado) return;

  //  this.personajes.splice(index, 1);
  //  console.log('Personaje eliminado:', eliminado);
 // }


 public onDeletePersonajeById(id:string){
  const eliminado = this.personajes.find(personaje => personaje.id === id);
  this.personajes = this.personajes.filter(personaje => personaje.id !== id);
  console.log('Personaje eliminado:', eliminado);
 }

}
