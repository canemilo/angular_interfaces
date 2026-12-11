import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

export interface CentroEducativo {
  id: number;
  nombre: string;
  localidad: string;
  familias: string[];
  logo: string;
}

@Component({
  selector: 'app-centro',
  imports: [UpperCasePipe],
  templateUrl: './centro.html',
  styleUrl: './centro.css',
})
export class Centro {
  public centro: CentroEducativo [] =[ {
    id: 1,
    nombre: 'IES Playamar',
    localidad: 'Torremolinos',
    familias: ['Informática y Comunicaciones', 'Transporte y Mantenimiento de Vehículos'],
    logo: 'logo1.png',
  },{
    id: 2,
    nombre: 'IES Jaracanda',
    localidad: 'Churriana',
    familias: ['Comunicaciones', 'Transporte y Mantenimiento de Vehículos'],
    logo: 'logo2.png',

  },];





  centroActual : CentroEducativo = this.centro[0];

  cambiarCentro():void {
    if(this.centroActual === this.centro[0]){
      this.centroActual = this.centro[1];
    } else {
      this.centroActual = this.centro[0];
    }
  }
}
