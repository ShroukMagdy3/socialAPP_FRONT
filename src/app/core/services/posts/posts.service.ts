import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../environment/environment';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  constructor(private httpClient:HttpClient) { }

  createPost(data:object):Observable<any>{
    return this.httpClient.post(`${api.baseUrl}posts` ,data)
  }

  getUserPosts():Observable<any>{
    return this.httpClient.get(`${api.baseUrl}posts?limit=50`)
  }

  getMyPosts():Observable<any>{
    return this.httpClient.get(`${api.baseUrl}users/664bcf3e33da217c4af21f00/posts?limit=5`)
  }

  getSinglePost(idPost:string):Observable<any>{
    return this.httpClient.get(`${api.baseUrl}posts/${idPost}`)
  }

  updatePost(data:object , postId:string):Observable<any>{
    return this.httpClient.put(`${api.baseUrl}posts/${postId}` ,data)
  }

  deletePost(idPost:string):Observable<any>{
    return this.httpClient.delete(`${api.baseUrl}posts/${idPost}`)
  }




}
