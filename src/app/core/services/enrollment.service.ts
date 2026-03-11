import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { baseUrl } from '../constant/constant';
import { Observable } from 'rxjs';
import { IEnrollment, IResponseOfAllEnrollments } from '../Types/all-types.interface';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class EnrollmentService {
private http = inject(HttpClient);


getAllEnrollments():Observable<IResponseOfAllEnrollments>{
return this.http.get<IResponseOfAllEnrollments>(baseUrl+'getAllEnrollments');
};


addEnrollment(data:any):Observable<any>{
return this.http.post(baseUrl+'addNewEnrollment' , data);
};


updateEnrollment(data:any , id : number){
return this.http.put(baseUrl+"updateEnrollment?id="+id,data);
};


softDeleteEnrollment(id:number){
return this.http.delete(baseUrl+'SoftDeleteById?id='+id);
};


removeEnrollment(id:number){
return this.http.delete(baseUrl+"DeleteById?id="+id);
};


getSpecificEnrollment(id:number):Observable<IEnrollment>{
return this.http.get<IEnrollment>(baseUrl+id); 
};




}
