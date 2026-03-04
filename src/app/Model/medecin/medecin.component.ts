import { Component } from '@angular/core';
import { AppComponent } from "../../app.component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-medecin',
  standalone: true,
  imports: [AppComponent,RouterLink],
  templateUrl: './medecin.component.html',
  styleUrl: './medecin.component.css'
})
export class MedecinComponent {

}
