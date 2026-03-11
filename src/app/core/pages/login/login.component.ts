import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';
import { gsap } from 'gsap';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit, AfterViewInit {
  loginForm = new FormGroup({
    userName: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
  });

  router = inject(Router);
  toastr = inject(ToastrService);
  cookieService = inject(CookieService);
  authService = inject(AuthService);

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    const form = document.getElementById('form');
    gsap.from(form, {
      duration: 2,
      y: -500,
      ease: 'back',
      yoyo: true,
    });
  }

  onSubmit() {
    const data = this.loginForm.value;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    };

    if(data.password == "2233" && data.userName == "admin"){
      this.router.navigateByUrl("/dashboard");
      this.toastr.success("Welcome Back 😊❤️");
      this.cookieService.set("userData" , JSON.stringify(data));
      this.authService.isLogged.set(true);
    }else{
      this.toastr.error(`The Data Is Invalid Please Try Again`);
    }
    
    if(data.password !="2233"){
      this.toastr.error(`The Password Is Wrong`);
    }
    
    if(data.userName != "admin"){
      this.toastr.error(`The User Name Is Wrong`);
    }


  }
}
