import { Component } from '@angular/core';
import {Router} from '@angular/router';
import {AuthenticationService} from '../../services/services/authentication.service';
import {NgIf} from '@angular/common';
import {CodeInputModule} from 'angular-code-input';

@Component({
  selector: 'app-activate-account',
  imports: [
    NgIf,
    CodeInputModule
  ],
  templateUrl: './activate-account.html',
  styleUrl: './activate-account.scss',
})
export class ActivateAccount {
  message : string = '';
  isOkay : boolean = true;
  submitted : boolean = false;

  constructor(private router : Router, private authenticationService: AuthenticationService) {
  }

  protected onCodeCompleted(token: string) {
    this.confirmAccount(token);
  }

  redirectToLogin(){
    this.router.navigate(['login']);
  }

  private confirmAccount(token: string) {
    this.authenticationService.confirm({
      token: token
    }).then(result => {
      this.message = "Your account has been activated. \n Now you can procced to login";
      this.submitted = true;
    }).catch(error => {
      this.message = "The token has been expired pr invalid";
      this.submitted = true;
      this.isOkay = false;
    });

  }
}
