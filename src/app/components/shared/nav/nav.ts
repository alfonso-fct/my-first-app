import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-nav',
  imports: [NgIf],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})

export class Nav {
  userLoginOn:boolean = false;

}
