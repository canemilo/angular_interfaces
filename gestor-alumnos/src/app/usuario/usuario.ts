import { Component } from '@angular/core';


 @Component({
  selector: 'app-usuario',
  standalone: false,
  styleUrl: './usuario.css',
  templateUrl: './usuario.html',
})

export class Usuario {
public username = "Daniel";
public isLoged = false; // <-- funciona como estado!


greet(){
  alert('HOLA!!!')
}


}
