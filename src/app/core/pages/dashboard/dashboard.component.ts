import {  Component, ElementRef, inject, OnInit, QueryList, signal, ViewChildren } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { IDashBoardResponse } from '../../Types/all-types.interface';
import { CommonModule, NgFor } from '@angular/common';
import { GlobalLoaderComponent } from '../../components/global-loader/global-loader.component';
import { gsap } from 'gsap';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, GlobalLoaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  dashboardData!: IDashBoardResponse;
  getDashboardLoading = signal<boolean>(false);

  @ViewChildren("card") 
  cards !: QueryList<ElementRef> 

  ngOnInit(): void {
    this.getDashboardData();
    
  };

  getDashboardData() {
    this.getDashboardLoading.set(true);
    this.dashboardService.getDashboardData().subscribe({
      next: (res) => {
        this.dashboardData = res;
        this.getDashboardLoading.set(false);
        console.log(res);
      },
      error: (err) => {
        this.getDashboardLoading.set(false);
      },
    });
  };


 
}
