import { Component, inject, Input, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../core/services/posts/posts.service';
import { Ipost } from '../../core/interfaces/ipost';
import { CommentsComponent } from "../../shared/ui/comments/comments.component";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-posts',
  imports: [CommentsComponent ,DatePipe],
  templateUrl: './my-posts.component.html',
  styleUrl: './my-posts.component.css'
})
export class MyPostsComponent {
  private readonly postsService=inject(PostsService)
  @Input({ required: true }) postId!: string;


posts:WritableSignal<Ipost[]> = signal([])

  ngOnInit(): void {
   this.getMyPost()
  }

  getMyPost(){
    this.postsService.getMyPosts().subscribe({
      next:(res)=>{
        console.log(res.posts);
        this.posts.set(res.posts);
      }
    })
  }
  
  deletePost(id:string){
this.postsService.deletePost(id).subscribe({
next:(res)=>{
  console.log(res);
  if(res.message =="success"){
    const currentPosts = this.posts();
    const updatedPosts = currentPosts.filter(post => post._id !== id);
    this.posts.set(updatedPosts);
  }
}
})
  }





}
