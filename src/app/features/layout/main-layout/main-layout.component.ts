import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarMainComponent } from "../navbar-main/navbar-main.component";

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavbarMainComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {

}
