import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

const conferenceResponse = {
  id: 1,
  title: 'Spring Boot & Angular Day',
  description: 'Une journée full stack.',
  date: '2027-02-10',
  nbrMax: 120,
  nbrReservation: 45,
  picture: null,
  organizers: [],
};

describe('App', () => {
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render conferences returned by the backend', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/home');
    fixture.detectChanges();
    httpTestingController.expectOne('/api/conferences').flush([conferenceResponse]);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Nos conférences');
    expect(compiled.textContent).toContain('Spring Boot & Angular Day');
  });

  it('should load conference details from the backend by id', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/conferences/1');
    fixture.detectChanges();
    httpTestingController.expectOne('/api/conferences/1').flush(conferenceResponse);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Spring Boot & Angular Day');
  });
});
