import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, retry } from 'rxjs';
import { api } from '../../environment/environment';
import { jwtDecode } from './../../../../../node_modules/jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class UserService {
userData:any

  constructor(private httpClient:HttpClient) { }

private readonly router=inject(Router);

  signUp(data:object):Observable<any>{
    return this.httpClient.post(`${api.baseUrl}users/signup` ,data)
  }
  signIn(data:object):Observable<any>{
    return this.httpClient.post(`${api.baseUrl}users/signin` ,data)
  }
  saveToke():void{
    if(localStorage.getItem("socialToken") != null){
      this.userData = jwtDecode(localStorage.getItem("socialToken") !)

    }
  }





  changePass(data:object):Observable<any>{
    return this.httpClient.patch(`${api.baseUrl}users/change-password`, data)
  }
  uploadPhoto(photo:any):Observable<any>{
    return this.httpClient.put(`${api.baseUrl}users/upload-photo` , photo)
  }
  getLoggedUser():Observable<any>{
    return this.httpClient.get(`${api.baseUrl}users/profile-data`)
  }


  logOut():void{
    localStorage.removeItem('socialToken')
    this.userData = null
    this.router.navigate(['/login']);
  }






}
