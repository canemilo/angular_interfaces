
import { Component } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interfaces';

@Component({
  selector: 'app-dbz-main-pages',
  standalone : false,
  templateUrl: 'main-pages.html'
})

export class MainPageComponent {

  public personajes:Personaje[]=[{
    nombre:'Krilin',
    fuerza:500

  },{
    nombre:'Goku',
    fuerza:10000

  },{
    nombre:'Satan',
    fuerza:450
  },{
    nombre:'Trunks',
    fuerza:3000
  },{
    nombre:'Vegeta',
    fuerza:10000
  }];


}
