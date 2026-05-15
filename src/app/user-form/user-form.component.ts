import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../models/user.model';

// Standalone component - lazy load hone ke liye module ki zaroorat nahi
@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {

  // Parent ko data bhejne ke liye EventEmitters
  @Output() formSubmit = new EventEmitter<User>();
  @Output() formClose = new EventEmitter<void>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Reactive form with validation
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.formSubmit.emit(this.userForm.value as User);
      this.userForm.reset();
    }
  }

  onClose(): void {
    this.formClose.emit();
  }
}
