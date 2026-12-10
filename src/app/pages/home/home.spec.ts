import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ConferenceResponse } from '../../models/conference';
import { Home } from './home';

const conferenceResponses: ConferenceResponse[] = [
  {
    id: 1,
    title: 'Spring Boot & Angular Day',
    description: 'Construire une application full stack.',
    date: '2027-02-10',
    nbrMax: 120,
    nbrReservation: 45,
    picture: '/images/conferences/c1.jpg',
    organizers: [],
  },
  {
    id: 2,
    title: 'Microservices with Spring Cloud',
    description: 'Eureka et API Gateway.',
    date: '2027-03-05',
    nbrMax: 80,
    nbrReservation: 80,
    picture: null,
    organizers: [],
  },
  {
    id: 3,
    title: 'AI for Software Engineering',
    description: 'Les assistants IA dans le développement.',
    date: '2027-04-18',
    nbrMax: 200,
    nbrReservation: 12,
    picture: null,
    organizers: [],
  },
  {
    id: 4,
    title: 'Agile & DevOps Summit',
    description: 'Scrum et CI/CD.',
    date: '2027-05-22',
    nbrMax: 60,
    nbrReservation: 0,
    picture: null,
    organizers: [],
  },
];

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let component: Home;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTestingController = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const listRequest = httpTestingController.expectOne('/api/conferences');
    expect(listRequest.request.headers.get('ngrok-skip-browser-warning')).toBe('true');
    listRequest.flush(conferenceResponses);
    fixture.detectChanges();
  });

  afterEach(() => httpTestingController.verify());

  it('should display conferences loaded from the backend', () => {
    const cards = fixture.nativeElement.querySelectorAll('.conference-card');

    expect(cards.length).toBe(4);
    expect(cards[0].textContent).toContain('Spring Boot & Angular Day');
    expect(cards[0].textContent).toContain('75');
    expect(cards[0].querySelector('a')?.getAttribute('href')).toBe('/conferences/1');
    expect(cards[1].querySelector('button').disabled).toBe(true);
  });

  it('should filter conferences by title and description', () => {
    const search = fixture.nativeElement.querySelector('#conference-search');
    search.value = 'eureka';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.conference-card');
    expect(cards.length).toBe(1);
    expect(cards[0].textContent).toContain('Microservices with Spring Cloud');
  });

  it('should reserve a place through the backend and refresh the count', () => {
    component.participate(component.conferences()[0]);
    const request = httpTestingController.expectOne('/api/conferences/1/reservations');
    expect(request.request.method).toBe('POST');
    request.flush({ ...conferenceResponses[0], nbrReservation: 46 });
    fixture.detectChanges();

    expect(component.conferences()[0].nbrReservation).toBe(46);
    expect(component.conferences()[0].placesDisponibles).toBe(74);
  });
});
