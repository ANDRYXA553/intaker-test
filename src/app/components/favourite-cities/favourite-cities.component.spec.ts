import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavouriteCitiesComponent } from './favourite-cities.component';

describe('CurrentWeatherContainerComponent', () => {
  let component: FavouriteCitiesComponent;
  let fixture: ComponentFixture<FavouriteCitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouriteCitiesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FavouriteCitiesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
