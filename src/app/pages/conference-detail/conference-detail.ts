import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-detail',
  imports: [RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly conferenceService = inject(ConferenceService);

  private readonly conferenceId = toSignal(
    this.route.paramMap.pipe(
      map((params) => {
        const rawId = params.get('id');
        if (!rawId || !/^\d+$/.test(rawId)) {
          return null;
        }
        return Number(rawId);
      })
    ),
    { initialValue: null }
  );

  readonly conference = computed<Conference | undefined>(() => {
    const id = this.conferenceId();
    return id === null ? undefined : this.conferenceService.getConferenceById(id);
  });

  participate(conference: Conference): void {
    this.conferenceService.participate(conference);
  }

  getOccupancyPercentage(conference: Conference): number {
    if (conference.placeMaximale <= 0) {
      return 0;
    }
    return Math.min(100, Math.round((conference.placeReservee / conference.placeMaximale) * 100));
  }
}
