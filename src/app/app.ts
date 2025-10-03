import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/shared/header/header";
import { Footer } from "./components/shared/footer/footer";
import { Dashboard } from "./components/pages/dashboard/dashboard";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Dashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  nombreProyecto = 'Mi primera App Angularrrr';
  descripcion = 'Esto es una decripción de mi proyecto';
}
