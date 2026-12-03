import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private readonly conferences: Conference[] = [
    new Conference(
      1,
      'Sommet de l’innovation',
      'Cité de la Culture, Tunis',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      120,
      45
    ),
    new Conference(
      2,
      'Conférence Tech & Intelligence artificielle',
      'Centre de congrès, Sousse',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80',
      80,
      80
    ),
    new Conference(
      3,
      'Forum de l’entrepreneuriat',
      'Hôtel Laico, Tunis',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      200,
      132
    ),
  ];

  getConferences(): Conference[] {
    return this.conferences;
  }

  getConferenceById(id: number): Conference | undefined {
    return this.conferences.find((conference) => conference.id === id);
  }

  participate(conference: Conference): void {
    if (conference.placesDisponibles > 0) {
      conference.placeReservee += 1;
    }
  }
}
