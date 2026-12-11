import { Component } from '@angular/core';

@Component({
  selector: 'app-lista',
  standalone: false,
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  public nombresHeroes: string[] = [
    'Goku',
    'Vegeta',
    'Trunks',
    'Gohan',
    'Piccolo',
    'Krillin',
    'Yamcha',
    'Tien',
    'Chiaotzu',
    'Master Roshi',
  ];
  public heroeEliminado?: string;
  public heroesEliminados: string[] = [];
  public eliminarUltimoHeroe(): void {
    this.heroeEliminado = this.nombresHeroes.pop();
  }

  public aniadirHeroe(): void {
    if (this.heroeEliminado) {
      this.nombresHeroes.push(this.heroeEliminado);
      this.heroeEliminado = undefined; // Lo vaciamos para no añadirlo dos veces
    }
  }
}
