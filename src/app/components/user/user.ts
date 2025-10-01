import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
   userList: string[] = [];

   newUser: string = '';

   addNewUser(){
    if(this.newUser && this.newUser.trim())
      this.userList.push(this.newUser.trim())

    this.newUser = ''
   }
}
