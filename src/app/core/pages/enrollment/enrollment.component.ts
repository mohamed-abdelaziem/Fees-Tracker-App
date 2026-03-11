import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnInit,
  QueryList,
  signal,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { EnrollmentService } from '../../services/enrollment.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { IBacthes, IEnrollment, IResponseOfAllEnrollments } from '../../Types/all-types.interface';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { BatcheService } from '../../services/batche.service';
import { GlobalLoaderComponent } from '../../components/global-loader/global-loader.component';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';

@Component({
  selector: 'app-enrollment',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, GlobalLoaderComponent, RouterLink],
  templateUrl: './enrollment.component.html',
  styleUrl: './enrollment.component.css',
})
export class EnrollmentComponent implements OnInit {
  enrollmentService = inject(EnrollmentService);
  batcheService = inject(BatcheService);
  toastrService = inject(ToastrService);

  @ViewChild('enrollmentModel') enrollmentModel!: ElementRef;

  batcheLoading = signal(false);
  getEnrollmentLoading = signal(false);
  addNewEnrLoading = signal(false);
  updateEnrollmentLoading = signal(false);
  deleteEnrollmentLoading = signal(false);

  enrollmentList = signal<IResponseOfAllEnrollments>([]);
  selectedEnrollmentId = signal(0);

  bathceList!: IBacthes;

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

  ngOnInit(): void {
    this.getAllEnrollments();
    this.getAllBathces();
  }

 

  // ================= Helpers =================

  getStatus() {
    const totalFees = +this.enrollmentForm.get('totalFees')?.value! || 0;
    const totalReceived = +this.enrollmentForm.get('totalReceived')?.value! || 0;

    if (totalReceived === 0) return 'Not Paid';
    if (totalReceived === totalFees) return 'Full Paid';
    return 'Partial Paid';
  }

  buildPayload() {
    return {
      ...this.enrollmentForm.value,
      status: this.getStatus(),
      isSoftDelete: false,
    };
  }

  toggleModal(show: boolean) {
    if (!this.enrollmentModel) return;

    const modal = this.enrollmentModel.nativeElement as HTMLElement;

    modal.classList.toggle('flex', show);
    modal.classList.toggle('hidden', !show);

    if (!show) {
      this.enrollmentForm.reset();
      this.selectedEnrollmentId.set(0);
    }
  }

  // ================= API Calls =================

  getAllEnrollments() {
    this.getEnrollmentLoading.set(true);

    this.enrollmentService.getAllEnrollments().subscribe({
      next: (res) => {
        this.enrollmentList.set(res);
        this.getEnrollmentLoading.set(false);
      },
      error: () => {
        this.getEnrollmentLoading.set(false);
      },
    });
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

  // ================= Modal =================

  onOpenModel() {
    this.toggleModal(true);
  }

  onCloseModel() {
    this.toggleModal(false);
  }

  // ================= CRUD =================

  addNewEnrollment() {
    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    this.addNewEnrLoading.set(true);

    const data = {
      ...this.buildPayload(),
      enrollmentId: 0,
    };

    console.log('The Data Sent To Api', data);

    this.enrollmentService.addEnrollment(data).subscribe({
      next: () => {
        this.toastrService.success('The Enrollment Added Successfully');
        this.addNewEnrLoading.set(false);
        this.toggleModal(false);
        this.getAllEnrollments();
      },
      error: (err) => {
        this.toastrService.error(err.error.message);
        console.log(err);
        this.addNewEnrLoading.set(false);
      },
    });
  }

  setToUpdate(item: IEnrollment) {
    this.enrollmentForm.patchValue(item);
    this.selectedEnrollmentId.set(item.enrollmentId);
    this.toggleModal(true);
  }

  updateEnrollment() {
    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    this.updateEnrollmentLoading.set(true);

    const data = this.buildPayload();

    this.enrollmentService.updateEnrollment(data, data.enrollmentId!).subscribe({
      next: () => {
        this.toastrService.success('The Enrollment Updated Successfully');
        this.updateEnrollmentLoading.set(false);
        this.toggleModal(false);
        this.getAllEnrollments();
      },
      error: () => {
        this.toastrService.error("Can't Update This Enrollment");
        this.updateEnrollmentLoading.set(false);
      },
    });
  }

  deleteEnrollmentById(id: number) {
    const isDelete = confirm('Are You Sure To Delete This Enrollment');
    if (!isDelete) return;

    this.deleteEnrollmentLoading.set(true);

    this.enrollmentService.removeEnrollment(id).subscribe({
      next: () => {
        this.toastrService.success('The Enrollment Deleted Successfully');
        this.deleteEnrollmentLoading.set(false);
        this.getAllEnrollments();
      },
      error: (err) => {
        this.toastrService.error(err.error.message);
        this.deleteEnrollmentLoading.set(false);
      },
    });
  }
}
