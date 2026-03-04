import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgIf} from "@angular/common";
import {Router} from "@angular/router";

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './role.component.html',
  styleUrl: './role.component.css'
})
export class RoleComponent implements OnInit{
  roleForm!: FormGroup;
  constructor(private fb: FormBuilder, private router:Router) {

  }


    ngOnInit(): void {
      this.roleForm = this.fb.group({
        id: null,
        name: ['', [Validators.required, Validators.minLength(6)]],
        isActive: [true]
      });
        throw new Error('role not available.');
    }

  onSubmit(): void {
    if (this.roleForm.valid) {
      console.log('Form data:', this.roleForm.value);
      // Envoyer les données au backend ici
    } else {
      console.log('Form is incorect');
      this.roleForm.markAllAsTouched();
    }

  }

}
