import { Component, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EnrollmentService } from '../../services/enrollment.service';
import { IBacthes, IEnrollment } from '../../Types/all-types.interface';
import { GlobalLoaderComponent } from '../../components/global-loader/global-loader.component';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BatcheService } from '../../services/batche.service';

@Component({
  selector: 'app-enrollment-details',
  imports: [GlobalLoaderComponent, CommonModule, ReactiveFormsModule],
  templateUrl: './enrollment-details.component.html',
  styleUrl: './enrollment-details.component.css',
})
export class EnrollmentDetailsComponent implements OnInit {
  activetedRoute = inject(ActivatedRoute);
  toastrService = inject(ToastrService);
  updateEnrollmentLoading = signal(false);
  deleteEnrollmentLoading = signal(false);
  batcheService = inject(BatcheService);
  router = inject(Router);
  enrollmentService = inject(EnrollmentService);
  enrollmentId = signal<number>(0);
  enrollment!: IEnrollment;
  getEnrollmentLoading = signal<boolean>(false);
  bathceList!: IBacthes;
  selectedEnrollmentId = signal(0);
  batcheLoading = signal(false);
  @ViewChild('enrollmentModel') enrollmentModel!: ElementRef;
  enrollmentForm = new FormGroup({
    enrollmentId: new FormControl(0),
    studentName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    contactNo: new FormControl('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(10),
    ]),
    totalFees: new FormControl(0, [Validators.required]),
    emi1: new FormControl(0, [Validators.required]),
    emi2: new FormControl(0, [Validators.required]),
    emi3: new FormControl(0, [Validators.required]),
    totalReceived: new FormControl(0, [Validators.required]),
    status: new FormControl(''),
    isSoftDelete: new FormControl(false),
    batchId: new FormControl(0),
  });

  toggleModal(show: boolean) {
    if (!this.enrollmentModel) return;

    const modal = this.enrollmentModel.nativeElement as HTMLElement;

    modal.classList.toggle('flex', show);
    modal.classList.toggle('hidden', !show);

    if (!show) {
      this.enrollmentForm.reset();
      this.selectedEnrollmentId.set(0);
      this.enrollmentForm.reset();
    }
  }

  onOpenModel() {
    this.toggleModal(true);
  }

  onCloseModel() {
    this.toggleModal(false);
  }

  ngOnInit(): void {
    this.activetedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.enrollmentId.set(Number(id));
        this.getSpecificEnrollment(Number(id));
      }
    });
    this.getAllBathces();
  }

  get paymentPercentage(): number {
    if (!this.enrollment?.totalFees) return 0;

    return Math.round((this.enrollment.totalReceived / this.enrollment.totalFees) * 100);
  }
  getSpecificEnrollment(id: number) {
    this.getEnrollmentLoading.set(true);
    this.enrollmentService.getSpecificEnrollment(id).subscribe({
      next: (res) => {
        this.enrollment = res;
        this.getEnrollmentLoading.set(false);
      },
      error: (err) => {
        this.getEnrollmentLoading.set(false);
        this.router.navigateByUrl(`/enrollment`);
        this.toastrService.error(`Can't Get This Enrollment`);
      },
    });
  }

  setToUpdate(item: any) {
    this.enrollmentForm.patchValue(item);
    this.toggleModal(true);
    this.enrollmentId.set(item.enrollmentId);
  }

  updateEnrollment() {
    this.updateEnrollmentLoading.set(true);
    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    const data = {
      ...this.enrollmentForm.value,
      status: this.getStatus(),
      isSoftDelete: false,
    };

    this.enrollmentService.updateEnrollment(data, this.enrollmentId()).subscribe({
      next: (res) => {
        this.toastrService.success(`The Evrollment Updated Successfully`);
        this.enrollmentForm.reset();
        this.onCloseModel();
        this.getSpecificEnrollment(this.enrollmentId());
      },
      error: (err) => {
        this.toastrService.error(err.error.message);
        this.enrollmentForm.reset();
        this.onCloseModel();
      },
    });
  };


  deleteEnrollmentById(){
    this.deleteEnrollmentLoading.set(true);

    this.enrollmentService.removeEnrollment(this.enrollmentId()).subscribe({
      next:(res)=>{
        this.deleteEnrollmentLoading.set(false);
        this.toastrService.success(`The Enrollment Deleted Successfully`);
        this.router.navigateByUrl("/enrollment");
      },
      error : (err)=>{
        this.toastrService.error(err.error.message);
      }
    })
  }

  getStatus() {
    const totalFees = +this.enrollmentForm.get('totalFees')?.value! || 0;
    const totalReceived = +this.enrollmentForm.get('totalReceived')?.value! || 0;

    if (totalReceived === 0) return 'Not Paid';
    if (totalReceived === totalFees) return 'Full Paid';
    return 'Partial Paid';
  }

  getAllBathces() {
    this.batcheLoading.set(true);

    this.batcheService.getAllBatches().subscribe({
      next: (res) => {
        this.bathceList = res;
        this.batcheLoading.set(false);
      },
      error: () => {
        this.batcheLoading.set(false);
      },
    });
  }
}
