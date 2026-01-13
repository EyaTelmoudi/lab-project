import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberOutilsComponent } from './member-outils.component';

describe('MemberOutilsComponent', () => {
  let component: MemberOutilsComponent;
  let fixture: ComponentFixture<MemberOutilsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberOutilsComponent]
    });
    fixture = TestBed.createComponent(MemberOutilsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
