import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions } from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-booking-confirm-dialog',
  imports: [MatDialogContent, MatDialogActions, MatButtonModule],
  templateUrl: './booking-confirm-dialog.html',
  styleUrl: './booking-confirm-dialog.scss',
})
export class BookingConfirmDialog {
  constructor(
    public dialogRef: MatDialogRef<BookingConfirmDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  confirm(): void {
    this.dialogRef.close(true);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

}
