import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TravelerService } from '../../services/traveler.service';
import { MatDialogRef, MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-traveler-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule
  ],
  templateUrl: './traveler-details.html',
  styleUrls: ['./traveler-details.scss']
})
export class TravelerDetails {
  traveler: any = {
    name: '',
    email: '',
    phone: '',
    gender: '',
    dob: '',           // final ISO datetime string will be set here
    documentType: '',
    documentFile: null
  };

  // new helpers for datepicker + time input
  dobDate: Date | null = null;
  dobTime: string = ''; // "HH:mm"

  constructor(
    private travelerService: TravelerService,
    public dialogRef: MatDialogRef<TravelerDetails>,
    private dialog: MatDialog
  ) {}

  onFileSelected(event: any) {
    this.traveler.documentFile = event.target.files[0];
  }

  save() {
    // set dob as ISO or empty string
   if (this.dobDate) {
      const dt = new Date(this.dobDate);
      const pad = (n: number) => n.toString().padStart(2, '0');
      // send date-only string expected by C# DateOnly (yyyy-MM-dd)
      this.traveler.dob = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    } else {
      this.traveler.dob = '';
    }

    // client-side required check (optional)
    if (Object.values(this.traveler).some(v => v === '' || v === null || v === undefined)) {
      alert('All fields are mandatory');
      return;
    }

    // build FormData matching TravelerDto field names
    const form = new FormData();
    form.append('name', this.traveler.name ?? '');
    form.append('email', this.traveler.email ?? '');
    form.append('phone', this.traveler.phone ?? '');
    form.append('gender', this.traveler.gender ?? '');
    form.append('dob', this.traveler.dob ?? '');
    form.append('documentType', this.traveler.documentType ?? '');
    if (this.traveler.documentFile) {
      form.append('documentFile', this.traveler.documentFile as File);
    }

    this.travelerService.saveTravelerForm(form).subscribe({
      next: (savedTraveler) => this.dialogRef.close(savedTraveler),
      error: err => {
        console.error('Save error', err);
        const validation = err?.error?.errors;
        if (validation && typeof validation === 'object') {
          const messages = Object.entries(validation)
            .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`)
            .join('\n');
          alert('Validation errors:\n' + messages);
        } else {
          alert('Save failed: ' + (err?.error?.title || err?.message || 'Unknown error'));
        }
      }
    });
  }
}
