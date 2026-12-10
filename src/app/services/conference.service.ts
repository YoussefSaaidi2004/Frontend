import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Conference, ConferenceResponse } from '../models/conference';
import { apiBaseUrl } from '../runtime-config';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${apiBaseUrl}/conferences`;
  private readonly requestOptions = {
    headers: new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' }),
  };

  getConferences(): Observable<Conference[]> {
    return this.http
      .get<ConferenceResponse[]>(this.apiUrl, this.requestOptions)
      .pipe(map((conferences) => conferences.map(Conference.fromResponse)));
  }

  getConferenceById(id: number): Observable<Conference> {
    return this.http
      .get<ConferenceResponse>(`${this.apiUrl}/${id}`, this.requestOptions)
      .pipe(map(Conference.fromResponse));
  }

  reserve(id: number): Observable<Conference> {
    return this.http
      .post<ConferenceResponse>(`${this.apiUrl}/${id}/reservations`, {}, this.requestOptions)
      .pipe(map(Conference.fromResponse));
  }
}
