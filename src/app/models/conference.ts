export class Conference {
  constructor(
    public id: number,
    public nom: string,
    public adresse: string,
    public image: string,
    public placeMaximale: number,
    public placeReservee: number
  ) {}

  get placesDisponibles(): number {
    return Math.max(0, this.placeMaximale - this.placeReservee);
  }
}
