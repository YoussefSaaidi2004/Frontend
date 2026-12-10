import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ConferenceResponse } from '../../models/conference';
import { routes } from '../../app.routes';
import { ConferenceDetail } from './conference-detail';

const conference: ConferenceResponse = {
  id: 1,
  title: 'Spring Boot & Angular Day',
  description: 'Une journée pour construire une application full stack.',
  date: '2027-02-10',
  nbrMax: 120,
  nbrReservation: 45,
  picture: '/images/conferences/c1.jpg',
  organizers: [
    {
      id: 1,
      name: 'Badia Bouhdid',
      email: 'badia@example.com',
      picture: null,
      university: 'ESPRIT',
    },
  ],
};

describe('ConferenceDetail', () => {
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('should display details loaded from the backend', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/1', ConferenceDetail);
    httpTestingController.expectOne('/api/conferences/1').flush(conference);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Spring Boot & Angular Day');
    expect(element.textContent).toContain('Conférence #1');
    expect(element.textContent).toContain('2027-02-10');
    expect(element.textContent).toContain('120');
    expect(element.textContent).toContain('45');
    expect(element.textContent).toContain('75');
    expect(element.textContent).toContain('38%');
    expect(element.textContent).toContain('Badia Bouhdid');
  });

  it('should reserve a place through the backend', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/1', ConferenceDetail);
    httpTestingController.expectOne('/api/conferences/1').flush(conference);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(false);

    button.click();
    const reservation = httpTestingController.expectOne('/api/conferences/1/reservations');
    expect(reservation.request.method).toBe('POST');
    reservation.flush({ ...conference, nbrReservation: 46 });
    harness.detectChanges();

    expect(element.textContent).toContain('46');
    expect(element.textContent).toContain('74');
  });

  it('should show Complet and disable Participer when conference is full', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/2', ConferenceDetail);
    httpTestingController
      .expectOne('/api/conferences/2')
      .flush({ ...conference, id: 2, nbrMax: 80, nbrReservation: 80 });
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Complet');
  });

  it('should show a not-found message for an unknown conference', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/999', ConferenceDetail);
    httpTestingController
      .expectOne('/api/conferences/999')
      .flush({}, { status: 404, statusText: 'Not Found' });
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    expect(element.textContent).toContain('Conférence introuvable');
  });

  it('should show a not-found message for an invalid id', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/abc', ConferenceDetail);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    expect(element.textContent).toContain('Conférence introuvable');
  });
});
