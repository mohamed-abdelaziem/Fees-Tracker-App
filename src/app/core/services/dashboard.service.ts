import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IDashBoardResponse } from '../Types/all-types.interface';
import { baseUrl } from '../constant/constant';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  
private http = inject(HttpClient);


getDashboardData():Observable<IDashBoardResponse>{
return this.http.get<IDashBoardResponse>(baseUrl+'GetDashboardStats');
}


}
