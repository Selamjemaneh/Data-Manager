import { Routes } from '@angular/router';
import { EmployeesComponent } from './components/employees/employees.component'; 
import { NewEmployeeComponent } from './components/new-employee/new-employee.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    component: EmployeesComponent,
  },
  {
    path: 'createNew',
    component: NewEmployeeComponent,
  },
  { path: 'createNew/:employeeId', component: NewEmployeeComponent } // New route for edit
  
];
