import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @ViewChild('nav') mynav!: ElementRef;

  @HostListener('window:scroll') onScroll(): void {
    if (scrollY > 0) {
      this.mynav.nativeElement.classList.add('py-3');
    } else {
      this.mynav.nativeElement.classList.remove('py-3');
    }
  }
}
