import { Component,OnInit } from "@angular/core";

@Component({

  selector :'app-contador',
  templateUrl: './contador.html',
  standalone : true,
})

export class ContadorComponent implements OnInit {
     // CONTADORES PARA BOTON

  public contador : number = 0;
  public valorX : number = 1; // valor de x por defecto

  constructor(){}
  ngOnInit() {

  }



  incrementar():void{
    this.contador+=this.valorX;
  }

  decrementar():void{
    this.contador-=this.valorX;
  }


  resetear():void{
    this.contador = 0;
  }
}
