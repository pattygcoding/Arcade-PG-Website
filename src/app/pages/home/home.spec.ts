import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the arcade heading', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(h1?.textContent).toContain('Patrick Goodwin');
    expect(h1?.textContent).toContain('Arcade');
  });

  it('should feature Rustcraft with a real gameplay preview', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const feature = compiled.querySelector('.arcade-feature')!;
    expect(feature.querySelector('h2')?.textContent).toContain('Rustcraft');
    expect(feature.querySelector('a[href="/rustcraft"]')).not.toBeNull();
    const preview = feature.querySelector<HTMLImageElement>('.arcade-feature__media img')!;
    expect(preview.getAttribute('src')).toBe('assets/images/rustcraft/world.png');
    expect(preview.getAttribute('alt')).toBe('');
  });

  it('should offer a selection row per game', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const routes = Array.from(compiled.querySelectorAll('.arcade-index__row')).map((link) =>
      link.getAttribute('href'),
    );
    expect(routes).toEqual([
      '/alkalab',
      '/chess',
      '/reclaim',
      '/rubik',
      '/rustcraft',
      '/snake',
      '/suprememc',
    ]);
  });

  it('should give every selection row its portfolio artwork mark', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const marks = Array.from(compiled.querySelectorAll<HTMLImageElement>('.arcade-index__icon'));

    expect(marks.map((mark) => mark.getAttribute('src'))).toEqual([
      'assets/images/alkalab.svg',
      'assets/images/chess.svg',
      'assets/images/reclaim.svg',
      'assets/images/rubik.svg',
      'assets/images/rustcraft.svg',
      'assets/images/snake.svg',
      'assets/images/suprememc.png',
    ]);
    // The mark is decorative: the row's own text already names the game.
    marks.forEach((mark) => expect(mark.getAttribute('alt')).toBe(''));
  });

  it('should keep the selection rows in alphabetical order', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const names = Array.from(compiled.querySelectorAll('.arcade-index__name strong')).map(
      (name) => name.textContent?.trim(),
    );
    expect(names).toEqual([
      'Alkalab',
      'Chess',
      'Reclaim 4160',
      "Rubik's Cube Solver",
      'Rustcraft',
      'Snake',
      'SupremeMC',
    ]);
  });
});
