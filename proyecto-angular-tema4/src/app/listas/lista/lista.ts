import { Component } from '@angular/core';

@Component({
  selector: 'app-lista',
  imports: [],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {

    public nombreHeroes: string[]=[
      'Goku',
      'Vegeta',
      'Trunks',
      'Krilin',
      'Batman',
      'Spiderman',
    ];

public agregarHeroe(nuevoNombre : string):void{
  this.nombreHeroes.push(nuevoNombre);
}

}
