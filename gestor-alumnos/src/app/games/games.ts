import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-games',
  standalone: false,
  styles: ``,
  template: `
  <h3> Los juegos favoritos de {{username}} </h3>
  <ul>
    @for (game of games;track game.id) {
    <li (clic)="fav(game.name)">{{ game.name }} </li>
    }
  </ul>
  `,
})
export class Games {
@Input() username = '';

fav(gameName : string) {
  alert(`A ${this.username} le gusta jugar a ${gameName}`);
}
games = [
  {id:1,
    name:'Uncharted 4'
  },
    {id:2,
    name:'Gta VI'
  },
    {id:3,
    name:'Grant Turismo 3'
  }
]




}
