import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstCompenent } from './first-compenent';

describe('FirstCompenent', () => {
  let component: FirstCompenent;
  let fixture: ComponentFixture<FirstCompenent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstCompenent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstCompenent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
