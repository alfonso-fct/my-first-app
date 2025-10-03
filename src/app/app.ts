import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/shared/header/header";
import { Footer } from "./components/shared/footer/footer";
import { Dashboard } from "./components/pages/dashboard/dashboard";
import { Nav } from "./components/shared/nav/nav";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Dashboard, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  nombreProyecto = 'Mi primera App Angularrrr';
  descripcion = 'Esto es una decripción de mi proyecto';
}
