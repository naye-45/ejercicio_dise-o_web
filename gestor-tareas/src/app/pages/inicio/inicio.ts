import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {

  nombre = "Nayeli ";

  profesion = "Desarrollador Web";

  mensaje = "Bienvenido a mi Gestor de Tareas";

  saludar() {
    this.mensaje = "Gracias por vistar la aplicacion";
  }

  despedir(){
    this.mensaje= "hasta pronto ";
  }

}
