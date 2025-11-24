import { AuthService } from '@abp/ng.core';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginService } from 'src/app/service/loginService';

@Component({
  selector: 'app-login',
  imports: [ ReactiveFormsModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
    showPassword: boolean = false;
 username = '';
  password = '';
  rememberMe = true;

  constructor(private loginService: LoginService,private authService:AuthService) {}
  

  login() {
    this.loginService.login(this.username, this.password, this.rememberMe);
  }
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
