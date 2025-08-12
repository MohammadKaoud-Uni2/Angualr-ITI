import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./Components/footer/footer.component";
import { NavbarComponent } from './Components/navbar/navbar.component';
import { HomeComponent } from './Components/home/home.component';
import { SidebarComponent } from "./Components/sidebar/sidebar.component";
import { OrderComponent } from "./Components/order/order.component";
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent, NavbarComponent, HomeComponent, SidebarComponent, OrderComponent, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  Direction: string = 'ltr'; // Default direction
  langauge?: string;

  constructor(private store: Store<{ lang: string }>) {
    this.store.select('lang').subscribe({
      next: (value) => {
        this.langauge = value;
        this.updateDirection(); // Call the method to update direction
      }
    });
  }

  updateDirection() {
    if (this.langauge === "en") {
      this.Direction = "ltr";
      console.log("Changed Direction inside app component to ltr");
    } else {
      this.Direction = "rtl";
      console.log("Changed Direction inside app component to rtl");
    }
  }
}
