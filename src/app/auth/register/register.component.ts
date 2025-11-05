import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']   // ✅ use scss for stability
})
export class RegisterComponent {
  loading = false;

  registerForm = this.fb.group({
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) { }

  onRegister() {
    if (this.registerForm.invalid) {
      this.snack.open('Please fill all fields correctly', 'Close', { duration: 2000 });
      return;
    }
   
    this.loading = true;

    this.auth.register(this.registerForm.value).subscribe({

      next: (res: any) => {
        this.snack.open('Registration successful! Please log in.', 'Close', { duration: 3000 });
        this.router.navigate(['/auth/login']);

      },
      error: (err: any) => {
        this.loading = false;
        this.snack.open(err.error?.error || 'Registration failed', 'Close', { duration: 3000 });
      },
    });
  }
}
