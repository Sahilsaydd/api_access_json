import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  UserService } from './services/user.service';
import { User } from './Interfaces/user';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
    userdata:User[]=[];
  constructor(private userservices:UserService){

  }


  ngOnInit(){
    this.getUser()
  }

  getUser(){
     this.userservices.getUser().subscribe((data:User[])=>{
      this.userdata = data;
      console.log(this.userdata)
    })
  }

  addUser(value:User){

    this.userservices.saveUser(value).subscribe((value:User)=>{
      console.log("Data Sent SuccessFully")

      if(value){
        this.getUser()
      }
    })
  }




}
