import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-detail',
  imports: [RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly conferenceService = inject(ConferenceService);
  private readonly destroyRef = inject(DestroyRef);

  readonly conference = signal<Conference | null>(null);
  readonly isLoading = signal(true);
  readonly isReserving = signal(false);
  readonly notFound = signal(false);
  readonly errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map((params) => {
          const rawId = params.get('id');
          return rawId && /^\d+$/.test(rawId) ? Number(rawId) : null;
        }),
        tap((id) => {
          this.conference.set(null);
          this.isLoading.set(id !== null);
          this.notFound.set(id === null);
          this.errorMessage.set(null);
        }),
        switchMap((id) => {
          if (id === null) {
            return of(null);
          }

          return this.conferenceService.getConferenceById(id).pipe(
            catchError((error: HttpErrorResponse) => {
              if (error.status === 404) {
                this.notFound.set(true);
              } else {
                this.errorMessage.set(
                  error.status === 0
                    ? 'Impossible de joindre le serveur. Vérifiez que le backend est démarré sur le port 8400.'
                    : 'Le chargement de cette conférence a échoué.',
                );
              }
              return of(null);
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((conference) => {
        this.conference.set(conference);
        this.isLoading.set(false);
      });
  }

  participate(conference: Conference): void {
    if (this.isReserving() || conference.placesDisponibles === 0) {
      return;
    }

    this.isReserving.set(true);
    this.errorMessage.set(null);
    this.conferenceService
      .reserve(conference.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (updatedConference) => {
          this.conference.set(updatedConference);
          this.isReserving.set(false);
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage.set(
            error.status === 409
              ? 'Cette conférence est complète.'
              : 'La réservation a échoué. Veuillez réessayer.',
          );
          this.isReserving.set(false);
        },
      });
  }

  getOccupancyPercentage(conference: Conference): number {
    if (conference.nbrMax <= 0) {
      return 0;
    }
    return Math.min(100, Math.round((conference.nbrReservation / conference.nbrMax) * 100));
  }

  getOrganizerNames(conference: Conference): string {
    return conference.organizers.map((organizer) => organizer.name).join(', ');
  }
}
