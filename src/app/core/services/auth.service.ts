import { inject, Injectable, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
isLogged = signal<boolean>(false);
cookieService = inject(CookieService);


constructor(){
if(!!this.cookieService.get("userData")){
this.isLogged.set(true);
}else{
this.isLogged.set(false);
}
}

}
