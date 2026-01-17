import { Component } from '@angular/core';
import {RegistrationRequest} from '../../services/models/registration-request';
import {FormsModule} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';
import {Router} from '@angular/router';
import {AuthenticationService} from '../../services/services/authentication.service';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    NgForOf,
    NgIf
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  registerRequest : RegistrationRequest = {email : '', firstName : '', lastName : '', password : ''};
  errorMsg : Array<string> = [];

  constructor(private router : Router, private authenticationService : AuthenticationService) {
  }

  register(){
    this.errorMsg = [];
    this.authenticationService.register({
      body : this.registerRequest
    }).then(result => {
      this.router.navigate(['activate-account']);
    }).catch(error => {
      this.errorMsg = error.error.validationErrors;
    })
  }

  login(){
    this.router.navigate(['login']);
  }

}
