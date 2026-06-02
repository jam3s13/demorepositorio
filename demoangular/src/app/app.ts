import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demoangular');

  usuarios = [
    { id: 1, nombre: 'Juan', correo: 'juan@example.com' },
    { id: 2, nombre: 'Ana', correo: 'ana@example.com' },
    { id: 3, nombre: 'Pedro', correo: 'pedro@example.com' },
  ];

  pasatiempos = [
    {id: 1, nombre: 'Luis', hobbies: 'Jugar futbol'},
    {id: 2, nombre: 'Junior', hobbies: 'Leer libros'},
    {id: 3, nombre: 'Ada', hobbies: 'tocar la guitarra'},
  ]

}

