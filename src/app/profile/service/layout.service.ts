import { Injectable } from '@angular/core';
import { fromEvent } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  dockPosition: 'bottom' | 'top' | 'left' | 'right' = 'left';

  constructor() {
    this.updateDockPosition();
    if (typeof window !== 'undefined') {
      fromEvent(window, 'resize').subscribe(() => this.updateDockPosition());
    }
  }

  updateDockPosition() {
    if (typeof window !== 'undefined') {
      const screenWidth = window.innerWidth;
      this.dockPosition = screenWidth < 990 ? 'bottom' : 'left';
    }
  }
}
