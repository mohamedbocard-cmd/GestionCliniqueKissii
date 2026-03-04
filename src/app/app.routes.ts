import { Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { RendezvousComponent } from './Model/rendezvous/rendezvous.component';
import { UsersComponent } from './Model/users/users.component';
import { ConsultationComponent } from './Model/consultation/consultation.component';
import { MedecinComponent } from './Model/medecin/medecin.component';
import { RoleComponent } from './Model/role/role.component';
import { LoginComponent } from './auth/login/login.component';
import { LogoutComponent } from './auth/logout/logout.component';
import {PatientComponent} from "./Model/patient/patient.component";
import {ApiservicepatService} from "./Services/apiservicepat.service";
import {UserserviceService} from "./Services/userservice.service";
import {RoleService} from "./Services/role.service";
import {authGuard} from "./Shared/guard/auth.guard";
import {HttpClientModule} from "@angular/common/http";
import {ConsultationService} from "./Services/consultation.service";

export const routes: Routes = [

  {path: 'login',
    component : LoginComponent
  },

  {
    path: 'logout',
    component: LogoutComponent
  },
  { path: 'accueil',
    component : AccueilComponent ,
    canActivate: [authGuard],
    children :[

        {
          path: '',
          redirectTo: '/login',
          pathMatch: 'full'
        },


      {path: 'patient' ,
      component : PatientComponent,
      providers: [ApiservicepatService] /* Import HttpClientModule*/
      },

      { path: ' ' ,redirectTo: 'patient', pathMatch: 'full'},


        {path: 'rendezvous',
        component : RendezvousComponent
        },

     {path: 'users',
      component : UsersComponent,
       providers: [UserserviceService]
     },

      {path: 'medecin',
      component : MedecinComponent
      },

      {path: 'consultations',
      component : ConsultationComponent,
        providers:[ConsultationService]
      },

      {path: 'roles',
      component : RoleComponent,
        providers: [RoleService]
      },




  ]},

];

