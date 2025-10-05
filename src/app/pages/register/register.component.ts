import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user/user.service';
import { routes } from '../../app.routes';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [RouterLink ,ReactiveFormsModule ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private readonly formbuilder = inject(FormBuilder);
  private readonly userService =inject(UserService);
private readonly router =inject(Router);
private readonly toastrService =inject(ToastrService);
  registerForm:FormGroup = this.formbuilder.group( {
    name:[null , [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(20),
    ],],
    email:[ null ,[Validators.required, Validators.email]],
    password: [
      null,
      [Validators.required, Validators.pattern(/^[A-Z][\w@#$%^&*!]{5,}$/)]
    ],
    rePassword: [null],
    dateOfBirth:[null , Validators.required],
   gender:['male' , Validators.required ]
  } ,{validators :[this.confirmPass]} )

  submitForm(){
    if(this.registerForm.valid){
      this.userService.signUp(this.registerForm.value).subscribe({
        next:(res)=>{
          console.log(res);
          if (res.message) {
            this.toastrService.info('Account Is Created')
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 2000);
          }
        },
        error:(err)=>{
          this.toastrService.error(err);
        }
      })
      console.log(this.registerForm.value);
    }

  }

confirmPass(group:AbstractControl){
  const pass = group.get('password')?.value;
  const repass =group.get('rePassword')?.value;
  return pass== repass ? null : {mismatch : true}
}


}





