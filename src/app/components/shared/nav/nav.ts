import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
  styleUrl: './nav.css',
  imports: [RouterLink]
})

export class Nav {
  userLogged:boolean = false;

}
