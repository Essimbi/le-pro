// navbar.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar">
      <div class="container-fluid">
        <a class="navbar-brand" routerLink="/">
          <span class="material-icons logo-icon">sports_soccer</span>
          Tournoi Football
        </a>
        <div class="nav-links">
          <a routerLink="/classement" routerLinkActive="active">Classement</a>
          <a routerLink="/matchs" routerLinkActive="active">Matchs</a>
          <a routerLink="/equipes" routerLinkActive="active">Équipes</a>
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  constructor() { }
  ngOnInit(): void { }
}