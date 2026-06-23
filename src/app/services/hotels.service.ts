import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";


@Injectable({ providedIn: 'root' })
export class HotelsService {
  private apiUrl = 'https://localhost:7078/api/hotels';

  constructor(private http: HttpClient) {}

  searchHotels(request: any): Observable<any[]> {
    return this.http.post<any[]>(`${this.apiUrl}/search`, request);
  }

  bookRoom(request: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/book`, request );
  }
}
