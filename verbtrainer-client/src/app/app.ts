import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { ScreenOrientation } from '@capacitor/screen-orientation';

// это корневой компонент
@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [RouterOutlet], 
  template: '<router-outlet></router-outlet>',
})
export class AppComponent implements OnInit{
  ngOnInit(): void {
    if (Capacitor.isNativePlatform()) {
      ScreenOrientation.lock ({ orientation: 'portrait' })
    }
  }
}
