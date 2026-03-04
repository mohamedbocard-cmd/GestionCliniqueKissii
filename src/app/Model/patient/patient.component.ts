import {Component, OnInit} from '@angular/core';
import { FormBuilder, Validators ,ReactiveFormsModule} from '@angular/forms';
import {ApiservicepatService} from "../../Services/apiservicepat.service";
import {NgIf} from "@angular/common";
import {Router} from "@angular/router";
import {HttpClient, HttpClientModule} from "@angular/common/http";
import {Patient} from "../patient";


@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HttpClientModule,
    NgIf
  ],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent implements OnInit {
  // patient = [];
  patientForm?: any;
  constructor(private fb: FormBuilder,private patientService:
  ApiservicepatService,private http: HttpClient ,private router:Router) {
    this.patientForm = [];
  }


  ngOnInit(): void {

    // Initialisation du formulaire avec des validations
    this.patientForm = this.fb.group({
      idpatient: null,
       codep: ['', [Validators.required]],
      nomp: ['', [Validators.required, Validators.minLength(30)]],
      prenom: ['', [Validators.required, Validators.minLength(30)]],
      email: ['', [Validators.required]],
      tel: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      sexe: ['', [Validators.required, Validators.minLength(2)]],
      adresse: ['', [Validators.required, Validators.minLength(13)]],
      datenaissance: ['', [Validators.required, Validators.minLength(8)]],
      profession: ['', [Validators.required, Validators.minLength(10)]],
      CIN:  ['', [Validators.required]],
      age:  ['', [Validators.required]],
    });


  }
  NouveauPatient(){
    this.patientService.NouveauPatient(this.patientForm).subscribe(data =>{
    console.log(data);
    this.getPatientList()
    },
      error => console.log(error));
  }
  public deletepatient():void {
    if(confirm(`Voulez-vous reelement supprimer ce patient ${this.patientForm}?`)) {
      this.patientService.deletepatient(this.patientForm.idpatient).subscribe({
        next:  ()=> this.NouveauPatient()

      });

    }
  }

  private getPatientList(){
    this.patientService.getPatientList().subscribe(data =>{
      this.patientForm = data

    })

  }
  // Méthode pour soumettre le formulaire

  onSubmit(): void {
   //console.log(this.patientForm);
    if (this.patientForm.valid) {
      console.log('Formulaire est bien  soumis:', this.patientForm.value);
    } else {
      console.log('Formulaire incorect');
    }
    this.NouveauPatient();
  }

//  Méthodes pour vérifier si les champs sont valides
// get idpatient() { return this.patientForm.get('idpatient'); }
//    get codep() { return this.patientForm.get('codep'); }
//    get nomp() { return this.patientForm.get('nomp'); }
//   get prenom() { return this.patientForm.get('prenom'); }
//    get email() { return this.patientForm.get('email'); }
//    get tel() { return this.patientForm.get('tel'); }
//    get sexe() { return this.patientForm.get('sexe'); }
//    get datenaissance() { return this.patientForm.get('datenaissance'); }
//   get profession() { return this.patientForm.get('profession'); }
//    get CIN() { return this.patientForm.get('CIN'); }
//    get age() { return this.patientForm.get('age'); }
//  */
  adresse: boolean | boolean | undefined;



}
