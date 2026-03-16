import { Component } from '@angular/core';
import { UserService } from '../../Services/user-service';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthStorage } from '../../Services/auth-storage';
import { Router } from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
@Component({
  selector: 'app-login',
  imports: [FormsModule,MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private userService: UserService, private authService: AuthStorage,private router:Router) {}

  login(loginForm: NgForm) {
    console.log(loginForm.value);
    this.userService.getAuth(loginForm.value).subscribe({
      next: (response:any) => {
        console.log(response);
        this.authService.setToken(response.token);
        this.authService.setRoles([response.role]);
        this.authService.isLoggedIn();
        this.authService.setUsername(response.username);
        if(response.role.includes('Admin')){
          this.router.navigate(['/admin']);
        }else if(response.role.includes('User')){
          this.router.navigate(['/user']);
        }
      },
      error: (err) => {
        console.log(err);
        alert('Invalid Credentials');
      },
    });
    loginForm.reset();
  }
  createAccount(){
    this.router.navigate(['/createAccount']);
  }
}
