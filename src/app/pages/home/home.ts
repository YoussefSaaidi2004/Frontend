import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
export class Home implements OnInit {
  private readonly conferenceService = inject(ConferenceService);
  private readonly destroyRef = inject(DestroyRef);

  readonly searchTerm = signal('');
  readonly conferences = signal<Conference[]>([]);
  readonly isLoading = signal(true);
  readonly loadError = signal<string | null>(null);
  readonly actionError = signal<string | null>(null);
  readonly reservingConferenceId = signal<number | null>(null);
  readonly filteredConferences = computed(() => {
    const term = this.searchTerm().trim().toLocaleLowerCase();
    if (!term) {
      return this.conferences();
    }

    return this.conferences().filter(
      (conference) =>
        conference.title.toLocaleLowerCase().includes(term) ||
        conference.description.toLocaleLowerCase().includes(term),
    );
  });

  ngOnInit(): void {
    this.conferenceService
      .getConferences()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (conferences) => {
          this.conferences.set(conferences);
          this.isLoading.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.loadError.set(
            error.status === 0
              ? 'Impossible de joindre le serveur. Vérifiez que le backend est démarré sur le port 8400.'
              : 'Le chargement des conférences a échoué.',
          );
          this.isLoading.set(false);
        },
      });
  }

  updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  participate(conference: Conference): void {
    if (this.reservingConferenceId() !== null || conference.placesDisponibles === 0) {
      return;
    }

    this.reservingConferenceId.set(conference.id);
    this.actionError.set(null);
    this.conferenceService
      .reserve(conference.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updatedConference) => {
          this.conferences.update((items) =>
            items.map((item) => (item.id === updatedConference.id ? updatedConference : item)),
          );
          this.reservingConferenceId.set(null);
        },
        error: (error: HttpErrorResponse) => {
          this.actionError.set(
            error.status === 409
              ? 'Cette conférence est complète.'
              : 'La réservation a échoué. Veuillez réessayer.',
          );
          this.reservingConferenceId.set(null);
        },
      });
  }
}
