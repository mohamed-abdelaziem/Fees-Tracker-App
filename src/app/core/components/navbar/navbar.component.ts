import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
router = inject(Router);
cookieService = inject(CookieService);
authService = inject(AuthService);



logOut(){
this.cookieService.delete("userData");
this.authService.isLogged.set(false);
this.router.navigateByUrl("/login");
}


}
