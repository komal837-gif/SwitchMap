import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ShowServiceService } from '../../services/show-service.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { Ishows } from '../../models/shows';

@Component({
  selector: 'app-search-movies',
  templateUrl: './search-movies.component.html',
  styleUrls: ['./search-movies.component.scss']
})
export class SearchMoviesComponent implements OnInit {
searchValue:FormControl = new FormControl('');
showsArr:Ishows[] = []
  constructor(private showService:ShowServiceService) { }

  ngOnInit(): void {
    this. getSearchedShows()
  }

  getSearchedShows(){
    this.searchValue.valueChanges
            .pipe(
              debounceTime(500),
              distinctUntilChanged(),
              switchMap(val =>{        
                return this.showService.SearchShows(val)
              })
            ).subscribe({
              next:data=>{
                console.log(data);
                this.showsArr = data
                
              },
              error:err=>{
                console.log(err);
                
              }
            })
  }


}
