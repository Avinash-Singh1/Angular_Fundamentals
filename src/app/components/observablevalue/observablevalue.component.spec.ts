import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservablevalueComponent } from './observablevalue.component';

describe('ObservablevalueComponent', () => {
  let component: ObservablevalueComponent;
  let fixture: ComponentFixture<ObservablevalueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservablevalueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservablevalueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
