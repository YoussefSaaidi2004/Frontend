import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conferenceService = inject(ConferenceService);

  searchTerm = '';
  conferences: Conference[] = this.conferenceService.getConferences();

  get filteredConferences(): Conference[] {
    const term = this.searchTerm.trim().toLocaleLowerCase();
    if (!term) {
      return this.conferences;
    }

    return this.conferences.filter(
      (conference) =>
        conference.nom.toLocaleLowerCase().includes(term) ||
        conference.adresse.toLocaleLowerCase().includes(term)
    );
  }

  updateSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  participate(conference: Conference): void {
    this.conferenceService.participate(conference);
  }
}
