import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {AccueilComponent} from "./accueil/accueil.component";
import {HttpClientModule} from "@angular/common/http";
import {ApiservicepatService} from "./Services/apiservicepat.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AccueilComponent, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers:[ApiservicepatService]

})
export class AppComponent {

  title = 'GestionCliniqueKissii';

}

