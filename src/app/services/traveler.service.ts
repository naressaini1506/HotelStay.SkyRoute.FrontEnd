import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class TravelerService {
  private apiUrl = 'https://localhost:7078/api/travelers/SaveTraveler';

  constructor(private http: HttpClient) {}

  saveTravelerForm(form: FormData): Observable<any> {
    const url = 'https://localhost:7078/api/travelers/SaveTraveler';
    return this.http.post(url, form); // do NOT set Content-Type header
  }
}
