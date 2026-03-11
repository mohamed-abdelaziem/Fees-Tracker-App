import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from './core/services/auth.service';
import { NavbarComponent } from "./core/components/navbar/navbar.component";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('fees-tracking');
  cookieService = inject(CookieService);
  router = inject(Router);
  authService = inject(AuthService);

  ngOnInit(): void {
    initFlowbite();
  };

  constructor(){
    if(!!this.cookieService.get('userData') || this.authService.isLogged()){
      this.router.navigateByUrl("/dashboard");
    }else{
      this.router.navigateByUrl("/login");
    }
  }



}
