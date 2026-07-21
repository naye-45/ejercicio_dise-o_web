import { Component } from '@angular/core';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [],
  templateUrl: './tareas.html',
  styleUrl: './tareas.css'
})
export class Tareas {

  tareas = [
    "Estudiar Angular",
    "Hacer ejercicio",
    "Terminar el proyecto"
  ];

}
