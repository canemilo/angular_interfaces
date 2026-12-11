import { Component } from '@angular/core';
import { ContadorModule } from './contador/contador.module';
import { HeroesModule } from './heroes/heroes.module';
import { DbzModule } from './dbz/dbz-module'; // Verifica si tu carpeta es 'dbz' o 'dbz2'

@Component({
  imports: [ContadorModule, HeroesModule, DbzModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public title = 'Daniel Garrido';


}
