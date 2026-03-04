import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {ConsultationService} from "../../Services/consultation.service";
import {Patient} from "../patient";
import {ApiservicepatService} from "../../Services/apiservicepat.service";

@Component({
  selector: 'app-consultation',
  standalone: true,
  templateUrl: './consultation.component.html',
  imports: [
    ReactiveFormsModule
  ],
  styleUrl: './consultation.component.css'
})
export class ConsultationComponent implements  OnInit {
  consultationForm!: FormGroup;
  patientForm: Patient[] = [];
  data: any;

  constructor(
    private fb: FormBuilder,
    private consultationService: ConsultationService,
    private ApiservicepatService: ApiservicepatService
  ) {
  }

  saveConsultation(){
    this.consultationService.saveConsultation(this.consultationForm).subscribe(data =>{
        console.log(data);
      },
      error => console.log(error));
  }

  public getAllconsultation(): void {
    this.consultationService.getAllconsultation().subscribe(data =>{
      //@ts-ignore
      this.consultationForm = data

    })

  }


  ngOnInit(): void {
    this.consultationForm = this.fb.group({
      codecons: ['', Validators.required],
      dateconsultation: ['', Validators.required],
      rapport: ['', Validators.required],
      idpatient: ['', Validators.required] /** for the foreinKey*/

    });

    this.ApiservicepatService.getPatientList().subscribe(data => {
      this.patientForm = data;
    });

  }

  onSubmit(): void {
    if (this.consultationForm.valid) {
      console.log('consultation soumis:', this.consultationForm.value);
    } else {
      console.log('consultation incorect');
    }
  }
}



