import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailPageTs } from './user-detail.page.js';

describe('UserDetailPageTs', () => {
  let component: UserDetailPageTs;
  let fixture: ComponentFixture<UserDetailPageTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailPageTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailPageTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
