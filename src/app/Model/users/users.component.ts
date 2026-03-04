import {Component, OnInit} from '@angular/core';
import {Users} from "../users";
import {UserserviceService} from "../../Services/userservice.service";
import {Role} from "../role";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {RoleService} from "../../Services/role.service";

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  users: Users[] = [];
  userserviceService: any
  data: any
  roles: Role[] = [];
  userForm!: FormGroup;

  constructor(private uses: UserserviceService, private fb: FormBuilder,
              private roleService: RoleService) {
  }

  ngOnInit(): void {
    this.userserviceService.getAllUsers().subscribe((data: any) => {
      this.uses = data;

      throw new Error('user introuvable !!.')
    })

    this.userForm = this.fb.group({
      iduser: null,
      firstname: ['', [Validators.required, Validators.minLength(20)]],
      lastname: ['', [Validators.required, Validators.minLength(20)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(9)]],
      role: [null, Validators.required] // clé étrangère role ,roleId
    });

    const iduser = 1; // Example: hardcoded, or from route
    this.userserviceService.getUserById(iduser).subscribe({
      next: (data: Users[]) => this.users = data,
      error: (err: any) => console.error('User not found in the database', err)

    });

  }
  onSubmit(): void {
    if (this.userForm.valid) {
      this.userserviceService.save(this.userForm.value).subscribe((response: any) => {
        console.log('User saved in the base', response);
      });
    }
  }
}
