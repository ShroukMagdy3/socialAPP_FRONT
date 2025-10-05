import { FlowbiteService } from './../../../core/services/flowbite/flowbite.service';
import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { UserService } from '../../../core/services/user/user.service';
import { IuserData } from '../../../core/interfaces/iuser-data';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-navbar-main',
  imports: [RouterLink ,DatePipe ,NgClass],
  templateUrl: './navbar-main.component.html',
  styleUrl: './navbar-main.component.css'
})
export class NavbarMainComponent {
  private readonly flowbiteService=inject(FlowbiteService);
  private readonly userService=inject(UserService);
  userData!:IuserData
  scroll:boolean = false;

ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.getLoggedData()
  }

  getLoggedData(){
    this.userService.getLoggedUser().subscribe({
      next:(res)=>{
console.log(res.user);
this.userData = res.user;

      }
    })
  }
  logOut(){
    this.userService.logOut();
  }
  @HostListener('window:scroll') onScroll(){
    if(window.scrollY > 0){
    this.scroll = true;
    }else{
      this.scroll=false;
    }
    }


}
