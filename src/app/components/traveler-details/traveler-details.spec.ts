import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelerDetails } from './traveler-details';

describe('TravelerDetails', () => {
  let component: TravelerDetails;
  let fixture: ComponentFixture<TravelerDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelerDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelerDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
