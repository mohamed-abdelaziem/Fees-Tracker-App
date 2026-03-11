import { Routes } from '@angular/router';

export const routes: Routes = [

 {
    path : "",
    redirectTo : "login",
    pathMatch:"full"
 },

 {
    path :"login",
    loadComponent : ()=>import("./core/pages/login/login.component").then(file=>file.LoginComponent),
    title : "Login"
 },

 {
    path : "dashboard",
    loadComponent : ()=>import("./core/pages/dashboard/dashboard.component").then(file=>file.DashboardComponent),
    title : "Dashboard"
 },

 {
    path : "enrollment",
    loadComponent : ()=>import("./core/pages/enrollment/enrollment.component").then(file=>file.EnrollmentComponent),
    title : "Enrollment"
 },

 {
    path : "enroll-details/:id",
    loadComponent : ()=>import("./core/pages/enrollment-details/enrollment-details.component").then(file=>file.EnrollmentDetailsComponent),
    title : "enroll-details"
 },

 {
    path : "batches",
    loadComponent : ()=>import("./core/pages/bathces/bathces.component").then(file=>file.BathcesComponent),
    title : "Batches"
 },


 {
    path : "batche-details/:id",
    loadComponent : ()=>import("./core/pages/batche-details/batche-details.component").then(file=>file.BatcheDetailsComponent),
    title : "batche-details"
 },


];
