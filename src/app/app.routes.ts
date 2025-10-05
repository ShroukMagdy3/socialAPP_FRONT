import { TimeLineComponent } from './pages/time-line/time-line.component';


import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';

import { MyPostsComponent } from './pages/my-posts/my-posts.component';
import { MainLayoutComponent } from './features/layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './features/layout/auth-layout/auth-layout.component';
import { authGuard } from './core/guards/auth/auth.guard';
import { loggedGuard } from './core/guards/logged/logged.guard';

export const routes: Routes = [
  {path:'' , redirectTo:'timeLine' ,pathMatch:'full'},
  {
    path:'',component:AuthLayoutComponent,  canActivate:[loggedGuard] ,children:[
      {path:'login' ,component:LoginComponent , title:'login'},
      {path:'register' ,component:RegisterComponent ,title:"register"},
    ]
  },
  {path:"" ,component:MainLayoutComponent , canActivate:[authGuard],children:[
    {path:'timeLine' ,component:TimeLineComponent ,title:'timeLine'},
    {path:'MyPosts' ,component:MyPostsComponent , title:'Posts' }

  ]}
];
