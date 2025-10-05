import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user/user.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule ,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly formbuilder = inject(FormBuilder);
  private readonly userService =inject(UserService);
private readonly router =inject(Router);
private readonly toastrService =inject(ToastrService);
  loginForm:FormGroup = this.formbuilder.group( {
    email:[ null ,[Validators.required, Validators.email]],
    password: [
      null,
      [Validators.required]
    ],

  } )
  submitForm(){
    if(this.loginForm.valid){
      this.userService.signIn(this.loginForm.value).subscribe({
        next:(res)=>{
          console.log(res);
          if (res.message) {
            this.toastrService.info('Logged!')
            this.userService.saveToke();
            setTimeout(() => {
              localStorage.setItem('socialToken' , res.token)
              this.router.navigate(['/timeLine']);
            }, 2000);
          }
        },
        error:(err)=>{
          this.toastrService.error(err);
        }
      })
      console.log(this.loginForm.value);
    }

}

}
