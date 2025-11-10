import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReplaysubjectValueComponent } from './replaysubject-value.component';

describe('ReplaysubjectValueComponent', () => {
  let component: ReplaysubjectValueComponent;
  let fixture: ComponentFixture<ReplaysubjectValueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReplaysubjectValueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReplaysubjectValueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
