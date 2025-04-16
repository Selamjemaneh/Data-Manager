import { FormsModule } from '@angular/forms'; // Import FormsModule
import { Component } from '@angular/core';
import { DataService } from '../../service/data.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-new-employee',
  standalone: true,
  imports: [FormsModule, CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, MatSnackBarModule],
  templateUrl: './new-employee.component.html',
  styleUrls: ['./new-employee.component.css'], 
})
export class NewEmployeeComponent {
  newEmployeeObj: any = {
    name: '',
    phoneNumber: '',
    email: '',
  };
   // ViewMode: 'new' for Create, 'edit' for Update
   viewMode: string = 'new'; 
   selectedEmployeeId: number | null = null;
  employees: any[] = [];
  constructor(
    private employeeService: DataService,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar ,
    private router: Router
  ) {}


  ngOnInit(): void {
    const employeeId = this.route.snapshot.paramMap.get('employeeId');
    if (employeeId) {
      this.selectedEmployeeId = +employeeId; 
      this.viewMode = 'edit'; 
      this.employeeService.getEmployeeById(this.selectedEmployeeId).subscribe((data) => {
        this.newEmployeeObj = { ...data }; 
      });
    } 
    else {
      this.viewMode = 'new';
    }
  }
  

  onSaveOrUpdate(): void {
    if (this.viewMode === 'new') {
      // Create new employee
      this.employeeService.createEmployee(this.newEmployeeObj).subscribe(
        (response) => {
          this.employees.push(response); 
          this.showSuccessNotification('Employee created successfully!');
        
          this.resetForm();
          setTimeout(() => {
            this.router.navigate(['/list']); 
          }, 2000); 
        },
        (error) => {
          console.error('Error creating employee:', error);
          alert('Error creating employee');
        }
      );
    } else if (this.viewMode === 'edit') {
     
      this.employeeService.updateEmployee(this.selectedEmployeeId!, this.newEmployeeObj).subscribe(
        (response) => {
          
          const index = this.employees.findIndex(emp => emp.id === this.selectedEmployeeId);
          if (index !== -1) {
            this.employees[index] = response;
          }
  
          this.showSuccessNotification('Employee updated successfully!');
          this.resetForm();
          setTimeout(() => {
            this.router.navigate(['/list']); 
          }, 2000);
        },
        (error) => {
          console.error('Error updating employee:', error);
          alert('Error updating employee');
        }
      );
    }
  }
  
showSuccessNotification(message: string): void {
  this.snackBar.open(message, 'Close', {
    duration: 3000,
    horizontalPosition: 'center',
    verticalPosition: 'top',
    panelClass: ['custom-snackbar'],
  });
}


resetForm() {
  this.newEmployeeObj = {
    name: '',
    phoneNumber: '',
    email: '',
  };
  this.viewMode = 'new'; 
}

}