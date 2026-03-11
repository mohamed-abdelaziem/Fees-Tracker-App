import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IBacthes } from '../Types/all-types.interface';
import { baseUrl } from '../constant/constant';

@Injectable({
  providedIn: 'root',
})
export class BatcheService {
  
private http = inject(HttpClient);


getAllBatches():Observable<IBacthes>{
return this.http.get<IBacthes>(baseUrl+"batches");
};


addNewBacthe(data:any):Observable<{batchId:number,batchName:string,createdDate:string}>{
return this.http.post<{batchId:number,batchName:string,createdDate:string}>(baseUrl+"batches" , data);
};

deleteBatche(id:number){
return this.http.delete<{batchId:number,batchName:string,createdDate:string}>(baseUrl+"batches/"+id);
};


updateBatche(id:number , data:any){
return this.http.put<{batchId:number,batchName:string,createdDate:string}>(baseUrl+"batches/"+id , data);
};


getSpecificBatche(id:number):Observable<{batchId:number,batchName:string,createdDate:string}>{
return this.http.get<{batchId:number,batchName:string,createdDate:string}>(baseUrl+"batches/"+id);
};



}
