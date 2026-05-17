import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  signupForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {

    this.signupForm = this.fb.group({
      name: ['', [Validators.required]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(6)
      ]]
    });

  }
  

  onSubmit() {

    if (this.signupForm.valid) {
      console.log(this.signupForm.value);
    } else {
      this.authService
  .signup(this.signupForm.value)
  .subscribe({

    next: (response) => {

      console.log('Signup Success', response);

    },

    error: (error) => {

      console.error('Signup Failed', error);

    }

  });
    }

  }

}