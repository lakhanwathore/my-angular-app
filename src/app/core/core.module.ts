import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule   // ✅ This enables HttpClient across the app
  ],
  exports: [
    HttpClientModule   // ✅ Optional: re-export it for other modules
  ]
})
export class CoreModule { }
