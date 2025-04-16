import { Component, inject } from '@angular/core';
import { DataService } from '../../service/data.service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTooltipModule, MatDialogModule, MatSnackBarModule],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent {
  employees: any[] = [];
  viewMode: string = 'new'; 
  selectedEmployeeId: number | null = null;
  newEmployeeObj: any = {}; 

  constructor(
    private employeeService: DataService,
    private dialog: MatDialog,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
   
    this.employeeService.getAllEmployees().subscribe((data: any) => {
      this.employees = data; 
    });
  }

  // Fetch the employee by ID to edit
  onEdit(employeeId: number): void {
    this.viewMode = 'edit';
    this.selectedEmployeeId = employeeId;
  
    this.employeeService.getEmployeeById(employeeId).subscribe((data) => {
      this.newEmployeeObj = { ...data }; 
      this.router.navigate(['/createNew', employeeId]);
    });
  }

  // Delete employee with confirmation
  onDelete(employeeId: number): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Are you sure you want to delete this employee?',
        confirmText: 'Delete',
        cancelText: 'Cancel',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.employeeService.deleteEmployee(employeeId).subscribe(
          (response) => {
            this.employees = this.employees.filter(emp => emp.id !== employeeId);
            this.showSuccessNotification('Employee deleted successfully!');
          },
          (error) => {
            console.error('Error deleting employee:', error);
          }
        );
      }
    });
  }

  showSuccessNotification(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar'],
    });
  }
}
