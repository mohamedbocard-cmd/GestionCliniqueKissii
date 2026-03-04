import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Role} from "../Model/role";

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor(private http: HttpClient) {}
  private baseApiurl = 'http://localhost:8135/api/v1/auth/roles';

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>('/api/v1/auth/roles');
  }
}
