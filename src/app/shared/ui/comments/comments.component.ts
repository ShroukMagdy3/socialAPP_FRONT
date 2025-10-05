import { Component, inject, Input, OnInit, signal, WritableSignal } from '@angular/core';
import { CommentsService } from '../../../core/services/comments/comments.service';
import { Icomments } from '../../../core/interfaces/icomments';
import { DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-comments',
  imports: [DatePipe ,ReactiveFormsModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css',
})
export class CommentsComponent implements OnInit {

  @Input({ required: true }) postId!: string;
  private readonly commentsService = inject(CommentsService);
  private readonly formBuilder = inject(FormBuilder);
  commentList:WritableSignal<Icomments[]> = signal([])  ;
   commentGroup!:FormGroup




  ngOnInit(): void {
    this.getAllComments();
    this.initForm();
  }
  initForm():void{
   this.commentGroup = this.formBuilder.group({
      content:[null],
      post:[this.postId],
    })
  }
  getAllComments() {
    this.commentsService.getPostComment(this.postId).subscribe({
      next: (res) => {
        this.commentList.set(res.comments);
      },
    });
  }
  sendComment(){
    this.commentsService.createComment(this.commentGroup.value).subscribe({
      next:(res)=>{
        this.commentList.set(res.comments) ;
        this.commentGroup.get('content')?.reset();
      }
    })
  }

}
