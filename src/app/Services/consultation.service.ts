import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Consultation} from "../Model/consultation";
import {Patient} from "../Model/patient";
import {FormGroup} from "@angular/forms";

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private apiUrl = 'http://localhost:8190/api/v1/auth/consultations';

  constructor(private http: HttpClient) {


  }
  public getAllconsultation(): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.apiUrl}/consultations`);
  }

  saveConsultation(consultation: FormGroup): Observable<Consultation> {
    return this.http.post<Consultation>(this.apiUrl, consultation);
  }



}
