import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Patient} from "../Model/patient";

@Injectable({
  providedIn: 'root'
})
export class ApiservicepatService {
  private baseApiurl = 'http://localhost:8190/api/v1/auth/patient/liste';  // URL du backend Spring
  constructor(private http: HttpClient) {

  }
  // Méthode pour appeler l'API GET
  public getPatientList(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${this.baseApiurl}/patient/liste`);
  }

  public NouveauPatient(patient:  Patient): Observable<Object[]> {
    return this.http.post<Patient[]>(`${this.baseApiurl}/patient/add`, patient);
  }

  public deletepatient(idpatient:  number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiurl}/${idpatient}`);
  }




}
