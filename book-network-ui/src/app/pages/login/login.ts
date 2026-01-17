import { Component } from '@angular/core';
import {AuthenticationRequest} from '../../services/models/authentication-request';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {AuthenticationService} from '../../services/services/authentication.service';
import {Token} from '../../services/services/token/token';

@Component({
  selector: 'app-login',
  imports: [
    NgForOf,
    FormsModule,
    NgIf
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  authRequest : AuthenticationRequest = {email: '', password: ''};
  errorMsg : Array<string> = [];

  constructor(private router : Router, private authService: AuthenticationService, private tokenService : Token) {
  }

  protected login() {
    this.errorMsg = [];
    this.authService.authenticate({
      body : this.authRequest
    }).then(result => {
      this.tokenService.token = result.token as string;
      console.log(result);
      this.router.navigate(['books']);
    }).catch(error => {
      console.log(error);
      if(error.error.validationErrors) {
        this.errorMsg = error.error.validationErrors;
      }else{
        this.errorMsg.push(error.error.error);
      }
    });
  }

  protected register() {
    this.router.navigate(['register']);
  }
}
