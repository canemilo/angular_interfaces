import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Contador } from './contador/contador';
import { AlumnosModule } from './alumnos/alumnos-module';
import { Usuario } from './usuario/usuario';
import { Games } from './games/games';

@NgModule({
  declarations: [App, Contador, Usuario, Games],
  imports: [BrowserModule, AppRoutingModule, AlumnosModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
