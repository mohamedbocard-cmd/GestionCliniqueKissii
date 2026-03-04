import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import { Observable } from 'rxjs';
import {Users} from "../Model/users";

@Injectable({
  providedIn: 'root'
})
export class UserserviceService {


  private baseApiurl = 'http://localhost:8190/api/v1/auth/users';

  constructor(private http: HttpClient) {
  }

  getAllUsers(): Observable<Users[]> {
    return this.http.get<Users[]>(this.baseApiurl);

  }

  save(user: Users): Observable<Users> {
    return this.http.post<Users>(this.baseApiurl, user);
  }

  deleteUserByid(iduser: number): Observable<void> {
    return this.http.delete<void>(`${this.baseApiurl}/${iduser}`);

  }

  getUserById(iduser: number): Observable<Users> {
    return this.http.get<Users>(`${this.baseApiurl}/${iduser}`);
  }
}
