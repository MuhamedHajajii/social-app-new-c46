import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagesHeader } from './pages-header';

describe('PagesHeader', () => {
  let component: PagesHeader;
  let fixture: ComponentFixture<PagesHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagesHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagesHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
