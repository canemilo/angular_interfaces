import { Component } from '@angular/core';

@Component({
  selector: 'app-contador',
  standalone: false,
  styleUrl: './contador.css',
  templateUrl: './contador.html',
})
export class Contador {

public contador : number = 0;
public limite : number = 15;


incrementar(valor:number):void{
  this.contador += valor;
    if (this.contador == 20){
    this.reset();

  }

}

reset():void{
  this.contador=10;
}






}
