import { Injectable } from '@angular/core';
import {jwtDecode} from 'jwt-decode';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'token';


  constructor() {
  }

  login(email?: string, password?: string): boolean {
    return (email == "mddiagana@gmail.com" && password == 'passer123') ? true : false;
  }

  getAuthToken(): string |null {
    return localStorage.getItem(this.tokenKey);
  }



  isAuth(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      // @ts-ignore
      const payload: any = jwtDecode(token);
      return payload.exp > Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  }

}
