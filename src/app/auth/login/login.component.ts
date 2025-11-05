import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) { }

  loginForm = this.fb.group({
    mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onLogin() {
    if (this.loginForm.invalid) {
      this.snack.open('Please fill all fields correctly', 'Close', { duration: 2000 });
      return;
    }

    this.loading = true;
    this.auth.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        // ✅ Store token
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));  // <-- ADD THIS LINE

        // ✅ Notify success
        this.auth.loginSuccess(); // ✅ Corrected line
        this.snack.open('Login successful!', 'Close', { duration: 2000 });
        this.router.navigate(['/product-list']);
      },
      error: (err: any) => {
        this.loading = false;
        this.snack.open(err.error?.error || 'Login failed', 'Close', { duration: 3000 });
      },
    });
  }
}
