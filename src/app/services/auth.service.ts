import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

import { LoginRequest } from '../models/login-request.model';
import { SignupRequest } from '../models/signup-request.model';
import { JwtResponse } from '../models/jwt-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  signup(signupRequest: SignupRequest): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/api/auth/signup`,
      signupRequest
    );

  }

  login(loginRequest: LoginRequest): Observable<JwtResponse> {

    return this.http.post<JwtResponse>(
      `${this.apiUrl}/api/auth/login`,
      loginRequest
    );

  }

}