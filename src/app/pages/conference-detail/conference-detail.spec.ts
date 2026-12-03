import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { ConferenceDetail } from './conference-detail';

describe('ConferenceDetail', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should display conference details for a valid id', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/1', ConferenceDetail);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Sommet de l’innovation');
    expect(element.textContent).toContain('Conférence #1');
    expect(element.textContent).toContain('Cité de la Culture, Tunis');
    expect(element.textContent).toContain('120');
    expect(element.textContent).toContain('45');
    expect(element.textContent).toContain('75');
    expect(element.textContent).toContain('38%');
  });

  it('should reserve a place when clicking Participer', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/1', ConferenceDetail);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(false);

    button.click();
    harness.detectChanges();

    expect(element.textContent).toContain('46');
    expect(element.textContent).toContain('74');
  });

  it('should show Complet and disable Participer when conference is full', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/2', ConferenceDetail);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Complet');
  });

  it('should display not-found message for an unknown or invalid id', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/999', ConferenceDetail);
    harness.detectChanges();

    const element = harness.routeNativeElement as HTMLElement;
    expect(element.textContent).toContain('Conférence introuvable');

    await harness.navigateByUrl('/conferences/abc', ConferenceDetail);
    harness.detectChanges();
    expect(element.textContent).toContain('Conférence introuvable');
  });
});
