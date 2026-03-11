import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { BatcheService } from '../../services/batche.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { GlobalLoaderComponent } from "../../components/global-loader/global-loader.component";
import { IBacthes } from '../../Types/all-types.interface';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-bathces',
  imports: [GlobalLoaderComponent , DatePipe , ReactiveFormsModule],
  templateUrl: './bathces.component.html',
  styleUrl: './bathces.component.css',
})
export class BathcesComponent implements OnInit{
batcheService = inject(BatcheService);
toastrService = inject(ToastrService);
router = inject(Router);
updateBatchLoading = signal<boolean>(false);
getAllBatchLoading = signal<boolean>(false);
addNewBatchLoading = signal<boolean>(false);
deleteBatchLoading = signal<boolean>(false);
batchesList !: IBacthes;
selectedBatchId = signal<number>(0);


batchForm = new FormGroup({
batchId : new FormControl(0),
batchName : new FormControl("" , [Validators.required , Validators.minLength(3)]),
createdDate : new FormControl(new Date())
});

@ViewChild("batchModel")
batchModel !: ElementRef;

ngOnInit(): void {
this.getAllBatches();
}

getAllBatches(){
this.getAllBatchLoading.set(true);
this.batcheService.getAllBatches().subscribe({
next : (res)=>{
this.batchesList = res;
this.getAllBatchLoading.set(false);
},
error : (err)=>{
this.toastrService.error(err.error.message);
this.getAllBatchLoading.set(false);
}
})
}


deleteBatchById(id:number){
this.deleteBatchLoading.set(true);

this.batcheService.deleteBatche(id).subscribe({
next : (res)=>{
this.toastrService.success(`The Bacth Deleted Successfully`);
this.getAllBatches();
this.deleteBatchLoading.set(false);
},
error : (err)=>{
this.toastrService.error(err.error.message);
this.getAllBatches();
this.deleteBatchLoading.set(false);
}
})

}


setBatchToUpdate(item:any){
this.onOpenBatchModel();
this.batchForm.patchValue(item);
this.selectedBatchId.set(item.batchId);
}

onCloseBatchModel(){
if(this.batchModel){
const model = this.batchModel.nativeElement as HTMLElement;
model.classList.remove('flex');
model.classList.add('hidden');
this.batchForm.reset();
this.selectedBatchId.set(0);
}
}


onOpenBatchModel(){
if(this.batchModel){
const model = this.batchModel.nativeElement as HTMLElement;
model.classList.remove('hidden');
model.classList.add('flex');
}
}



addNewBatch(){
this.addNewBatchLoading.set(true);

if(this.batchForm.invalid){
this.batchForm.markAllAsTouched();
return;
}

const data = {
...this.batchForm.value ,
createdDate : new Date(),
batchId : 0
};


this.batcheService.addNewBacthe(data).subscribe({
next : (res)=>{
this.toastrService.success(`The Batch Created Successfully`);
this.addNewBatchLoading.set(false);
this.onCloseBatchModel();
this.batchForm.reset();
this.getAllBatches();
},

error : (err)=>{
this.toastrService.error(err.error.message);
this.addNewBatchLoading.set(false);
this.onCloseBatchModel();
this.batchForm.reset();
}
})
};


updateBatch(){
this.updateBatchLoading.set(true);

const data = {
...this.batchForm.value ,
createdDate : new Date(),
batchId : this.selectedBatchId()
};


this.batcheService.updateBatche(this.selectedBatchId() , data).subscribe({
next : (res)=>{
this.toastrService.success(`The Batch Updated Successfully`);
this.updateBatchLoading.set(false);
this.onCloseBatchModel();
this.batchForm.reset();
this.selectedBatchId.set(0);
this.getAllBatches();
},

error : (err)=>{
this.toastrService.error(err.error.message);
this.onCloseBatchModel();
this.batchForm.reset();
this.selectedBatchId.set(0);
this.getAllBatches();
}
})

}

}
