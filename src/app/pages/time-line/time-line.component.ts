import { Component, Inject, inject, Input, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { PostsService } from '../../core/services/posts/posts.service';
import { Ipost } from '../../core/interfaces/ipost';
import { DatePipe } from '@angular/common';
import { CommentsComponent } from '../../shared/ui/comments/comments.component';
import { initFlowbite } from 'flowbite';
import { FormsModule } from '@angular/forms';
import { FlowbiteService } from '../../core/services/flowbite/flowbite.service';
import {  NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-time-line',
  imports: [DatePipe, CommentsComponent, FormsModule],
  templateUrl: './time-line.component.html',
  styleUrl: './time-line.component.css',
})
export class TimeLineComponent implements OnInit {
  private readonly ngxSpinner=inject(NgxSpinnerService)
  content: string = '';
  posts:WritableSignal<Ipost[]> =signal([]);
  private readonly postsService = inject(PostsService);
  private readonly flowbiteService=inject(FlowbiteService)
  saveFile!: File;





  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.getAllPosts();
  }
  getAllPosts() {
    this.postsService.getUserPosts().subscribe({
      next: (res) => {
        this.posts.set(res.posts);
        console.log(res.posts);
      },
    });
  }

  changeInput(e: Event) {
    const file = e.target as HTMLInputElement;
    if (file.files && file.files?.length > 0) {
      this.saveFile = file.files[0];
    }
  }


  createPost(){
    const formData = new FormData();
    if (this.content) {
      formData.append('body', this.content);
    }
    if (this.saveFile) {
      formData.append('image', this.saveFile);
    }
    this.postsService.createPost(formData).subscribe({
      next:(res)=>{
        console.log(res);
        if(res.message =='success'){
          
          this.content="";
        }
      }
    })
  }





  // openModal(postId:string) {
  //   const modal = document.getElementById('authentication-modal2');
  //   if (modal) {
  //     modal.classList.remove('hidden');
  //   }
  //   const formData = new FormData();
  //   formData.append('body' ,this.content)
  //   formData.append('image' ,this.saveFile)
  //   this.postsService.updatePost(formData ,postId).subscribe({
  //     next:(res)=>{
  //       console.log(res);

  //     }
  //   })




  // }

  // Close the modal
  closeModal() {
    const modal = document.getElementById('authentication-modal2');
    if (modal) {
      modal.classList.add('hidden');
    }
  }







}
