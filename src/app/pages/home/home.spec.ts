import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let component: Home;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display the three conferences and available places', () => {
    const cards = fixture.nativeElement.querySelectorAll('.conference-card');

    expect(cards.length).toBe(3);
    expect(cards[0].textContent).toContain('75');
    expect(cards[0].querySelector('a')?.getAttribute('href')).toBe('/conferences/1');
    expect(cards[1].querySelector('button').disabled).toBe(true);
  });

  it('should filter conferences by name and address', () => {
    const search = fixture.nativeElement.querySelector('#conference-search');
    search.value = 'Sousse';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.conference-card');
    expect(cards.length).toBe(1);
    expect(cards[0].textContent).toContain('Conférence Tech');
  });

  it('should reserve a place and not exceed the conference capacity', () => {
    const conference = component.conferences[0];
    component.participate(conference);
    expect(conference.placesDisponibles).toBe(74);

    conference.placeReservee = conference.placeMaximale;
    component.participate(conference);
    expect(conference.placeReservee).toBe(conference.placeMaximale);
  });
});
