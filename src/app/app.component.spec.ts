import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponentComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [RouterTestingModule],
    declarations: [AppComponentComponent]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponentComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'MyClassicApp'`, () => {
    const fixture = TestBed.createComponent(AppComponentComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('MyClassicApp');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponentComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('MyClassicApp app is running!');
  });
});
