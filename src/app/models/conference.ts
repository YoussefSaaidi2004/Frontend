export interface Organizer {
  id: number;
  name: string;
  email: string;
  picture: string | null;
  university: string | null;
}

export interface ConferenceResponse {
  id: number;
  title: string;
  description: string | null;
  date: string;
  nbrMax: number;
  nbrReservation: number | null;
  picture: string | null;
  organizers: Organizer[] | null;
}

export class Conference {
  readonly description: string;
  readonly nbrReservation: number;
  readonly organizers: Organizer[];

  constructor(
    readonly id: number,
    readonly title: string,
    description: string | null,
    readonly date: string,
    readonly nbrMax: number,
    nbrReservation: number | null,
    readonly picture: string | null,
    organizers: Organizer[] | null,
  ) {
    this.description = description ?? '';
    this.nbrReservation = nbrReservation ?? 0;
    this.organizers = organizers ?? [];
  }

  get placesDisponibles(): number {
    return Math.max(0, this.nbrMax - this.nbrReservation);
  }

  static fromResponse(response: ConferenceResponse): Conference {
    return new Conference(
      response.id,
      response.title,
      response.description,
      response.date,
      response.nbrMax,
      response.nbrReservation,
      response.picture,
      response.organizers,
    );
  }
}
