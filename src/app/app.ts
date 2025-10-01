import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User  } from './components/user/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, User],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  nombreProyecto = 'Mi primera App Angularrrr';
  descripcion = 'Esto es una decripción de mi proyecto';
}
