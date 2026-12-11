import { Component, EventEmitter, Output, output } from '@angular/core';

@Component({
  selector: 'app-heroe',
  imports: [],
  templateUrl: './heroe.html',
  styleUrl: './heroe.css',
})
export class Heroe {

  public nombre : string = 'Snake';
  public edad : number = 44;

  // descripcion false
  public verDescripcion: boolean = false;

  constructor(){}
  ngOnInit() {}
  public get nombreCapitalizado():string{
    return this.nombre.toUpperCase();

  }

  public getDescripcion():string{
    return `Nombre: ${this.nombre} :  Edad:${this.edad}`;

  }

  @Output()
  public onCambiarNombre : EventEmitter<string>= new EventEmitter();

  public cambiarNombre():void{

    this.nombre = 'Mario Bross';
    this.onCambiarNombre.emit(this.nombre);
  }

}
