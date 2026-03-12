import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ShowServiceService {
BASE_URL = environment.SHOW_URL
SEARCH_URL = `${this.BASE_URL}/search/shows`

  constructor( private _http:HttpClient) { }

SearchShows(query:string){
  let params = new HttpParams()
            .set('q',query)
  return this._http.get<any>(this.SEARCH_URL, 
    {
      params:params
    }
  )
}

}
