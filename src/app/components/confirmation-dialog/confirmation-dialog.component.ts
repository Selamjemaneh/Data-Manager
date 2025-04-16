import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-container">
      <h2>{{ data.title }}</h2>
      <p>This action cannot be undo.</p>
      <div class="button-group">
        <button mat-button class="cancel-button" (click)="onCancel()">
          {{ data.cancelText }}
        </button>
        <button mat-button color="warn" class="delete-button" (click)="onConfirm()">
          {{ data.confirmText }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dialog-container {
      text-align: center;
      padding: 20px;
      border-radius: 8px;
      background: white;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    }

    .warning-icon {
      font-size: 48px;
      color: #d32f2f;
      margin-bottom: 10px;
    }

    h2 {
      font-size: 20px;
      font-weight: bold;
      color: #333;
      margin-bottom: 8px;
    }

    p {
      font-size: 14px;
      color: #666;
      margin-bottom: 20px;
    }

    .button-group {
      display: flex;
      justify-content: space-around;
      margin-top: 20px;
    }

    .cancel-button {
      background: #ccc;
      color: #333;
      border-radius: 4px;
      padding: 8px 16px;
      transition: background 0.3s;
    }

    .cancel-button:hover {
      background: #b3b3b3;
    }

    .delete-button {
      background: #d32f2f;
      color: white !important; 
      border-radius: 4px;
      padding: 8px 16px;
      transition: background 0.3s;
    }

    .delete-button:hover {
      background: #b71c1c;
    }
  `]
})
export class ConfirmationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
