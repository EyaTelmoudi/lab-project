import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberFormComponent } from './member-form/member-form.component';
import { MemberComponent } from './member/member.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ToolComponent } from './tool/tool.component';
import { ArticleComponent } from './article/article.component';
import { MemberPublicationsComponent } from './member-publications/member-publications.component';
import { LoginComponent } from './login/login.component';
import { MemberOutilsComponent } from './member-outils/member-outils.component';
import { MemberEvenementsComponent } from './member-evenements/member-evenements.component';
import { ProfileComponent } from './profile/profile.component';

const routes: Routes = [
   { path: 'profile', component: ProfileComponent },


  {
  path: 'members', component: MemberComponent
},
{
  path: 'members/create', component: MemberFormComponent
},
{
  path: 'members/:id/edit', component: MemberFormComponent
},

  {
    path:'events',
    pathMatch:'full',
    component:MemberEvenementsComponent,
  },

  { 
    path: 'outils', 
    component: MemberOutilsComponent 
  },
  { path: 'login', 
    component: LoginComponent 
  },

  {
  path: 'publications',
  pathMatch: 'full',
  component: MemberPublicationsComponent
  },
  {
    path:'dashboard',
    pathMatch:'full',
    component:DashboardComponent,
  },
  {
    path:'members',
    pathMatch:'full',
    component:MemberComponent,
  },
  {
    path:'tools',
    pathMatch:'full',
    component:ToolComponent,
  },
  {
    path:'articles',
    pathMatch:'full',
    component:ArticleComponent,
  },

  {
    path:'create',
    pathMatch:'full',
    component:MemberFormComponent, 
  },
  {
    path:'member',
    pathMatch:'full',
    component:MemberComponent,
  },
  { 
    path: '', 
    redirectTo: '/login', 
    pathMatch: 'full' 
  }, 

  { 
    path: '**', 
    redirectTo: '/login' 
  }

  /*
  {
    path:'',
    component:MemberComponent,
  },
  {
    path:'**',
    component:MemberComponent,
  }*/
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
