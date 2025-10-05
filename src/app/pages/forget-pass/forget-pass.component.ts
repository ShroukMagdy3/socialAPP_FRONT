import { UserService } from './../../core/services/user/user.service';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forget-pass',
  imports: [ReactiveFormsModule ],
  templateUrl: './forget-pass.component.html',
  styleUrl: './forget-pass.component.css'
})
export class ForgetPassComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly userService = inject(UserService);



  resetPass:FormGroup= this.formBuilder.group({
    password:[null , [Validators.required]],
    newPassword:[null ,[Validators.required ,Validators.pattern(/^[A-Z][\w@#$%^&*!]{5,}$/) ]]
  })


  submitForm(){
    console.log(this.resetPass.value);
    this.userService.changePass(this.resetPass.value).subscribe({
      next:(res)=>{
        console.log(res);
      }
    })
  }




}
