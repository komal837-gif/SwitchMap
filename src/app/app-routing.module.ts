import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SearchMoviesComponent } from './shared/components/search-movies/search-movies.component';
import { ProductComponent } from './shared/components/product/product.component';

const routes: Routes = [
  {
    path:'',
    component:SearchMoviesComponent
  },
  {
    path:'show',
    component:SearchMoviesComponent
  },
  {
    path:'product',
    component:ProductComponent
  },
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
