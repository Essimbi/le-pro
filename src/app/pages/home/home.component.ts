// home.component.ts
import { Component, OnInit, AfterViewInit, ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { Renderer2 } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [CommonModule],
  animations: [
    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-20px)' }),
          stagger('100ms', [
            animate('500ms ease-out', style({ opacity: 1, transform: 'none' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class HomeComponent implements OnInit, AfterViewInit {

  // Données de test pour le classement (Top 5)
  classementApercu = [
    { rang: 1, equipe: 'Équipe A', logo: 'assets/bg.jpg', matchsJoues: 5, derniersResultats: ['V', 'V', 'N', 'V', 'V'], butsMarques: 10, butsEncaisses: 3, differenceButs: 7, points: 13 },
    { rang: 2, equipe: 'Équipe B', logo: 'assets/bg.jpg', matchsJoues: 5, derniersResultats: ['D', 'V', 'V', 'N', 'V'], butsMarques: 8, butsEncaisses: 4, differenceButs: 4, points: 10 },
    { rang: 3, equipe: 'Équipe C', logo: 'assets/bg.jpg', matchsJoues: 5, derniersResultats: ['V', 'N', 'D', 'V', 'N'], butsMarques: 6, butsEncaisses: 5, differenceButs: 1, points: 8 },
    { rang: 4, equipe: 'Équipe D', logo: 'assets/bg.jpg', matchsJoues: 5, derniersResultats: ['D', 'D', 'V', 'D', 'V'], butsMarques: 5, butsEncaisses: 8, differenceButs: -3, points: 6 },
    { rang: 5, equipe: 'Équipe E', logo: 'assets/bg.jpg', matchsJoues: 5, derniersResultats: ['N', 'D', 'V', 'N', 'D'], butsMarques: 4, butsEncaisses: 7, differenceButs: -3, points: 5 }
  ];

  // Données de test pour le match en cours
  matchEnCours = {
    equipeA: {
      nom: 'Équipe F',
      logo: 'assets/bg.jpg',
      coach: 'Coach F',
      formation: '4-3-3',
      joueurs: ['Gardien F', 'Défenseur F1', 'Défenseur F2', 'Défenseur F3', 'Défenseur F4', 'Milieu F1', 'Milieu F2', 'Milieu F3', 'Attaquant F1', 'Attaquant F2', 'Attaquant F3']
    },
    equipeB: {
      nom: 'Équipe G',
      logo: 'assets/bg.jpg',
      coach: 'Coach G',
      formation: '4-4-2',
      joueurs: ['Gardien G', 'Défenseur G1', 'Défenseur G2', 'Défenseur G3', 'Défenseur G4', 'Milieu G1', 'Milieu G2', 'Milieu G3', 'Milieu G4', 'Attaquant G1', 'Attaquant G2']
    },
    arbitre: 'Arbitre Dupont',
    score: '1 - 0',
    buteurs: [
      { buteur: 'Attaquant F3', minute: '25' }
    ],
    cartons: [
      { joueur: 'Défenseur G3', minute: '35', couleur: 'jaune' },
      { joueur: 'Attaquant F2', minute: '42', couleur: 'jaune' }
    ]
  };

  // Données de test pour les matchs passés
  matchsPasses = [
    { equipe1: 'Équipe C', logo1: 'assets/bg.jpg', equipe2: 'Équipe D', logo2: 'assets/bg.jpg', score: '1 - 1', date: '11/09/2025' },
    { equipe1: 'Équipe A', logo1: 'assets/bg.jpg', equipe2: 'Équipe B', logo2: 'assets/bg.jpg', score: '2 - 1', date: '10/09/2025' },
    { equipe1: 'Équipe H', logo1: 'assets/bg.jpg', equipe2: 'Équipe I', logo2: 'assets/bg.jpg', score: '3 - 2', date: '09/09/2025' },
  ];

  // Données de test pour les matchs à venir
  matchsAVenir = [
    { equipe1: 'Équipe B', logo1: 'assets/bg.jpg', equipe2: 'Équipe A', logo2: 'assets/bg.jpg', date: '15/09/2025', heure: '18:00' },
    { equipe1: 'Équipe D', logo1: 'assets/bg.jpg', equipe2: 'Équipe C', logo2: 'assets/bg.jpg', date: '16/09/2025', heure: '20:30' },
    { equipe1: 'Équipe E', logo1: 'assets/bg.jpg', equipe2: 'Équipe H', logo2: 'assets/bg.jpg', date: '17/09/2025', heure: '19:00' },
  ];

  // Propriétés et références pour le carrousel
  @ViewChild('resultsCarousel') resultsCarouselContainer!: ElementRef;
  @ViewChild('upcomingCarousel') upcomingCarouselContainer!: ElementRef;

  @ViewChildren('resultsItems') resultsItems!: QueryList<ElementRef>;
  @ViewChildren('upcomingItems') upcomingItems!: QueryList<ElementRef>;

  currentResultIndex = 0;
  currentUpcomingIndex = 0;
  slideInterval: any;

  constructor(private renderer: Renderer2) { }

  ngOnInit(): void {
    // Peut être utilisé pour des initialisations futures.
  }

  ngAfterViewInit(): void {
    this.startCarousel(this.resultsCarouselContainer.nativeElement, this.resultsItems, 'results');
    this.startCarousel(this.upcomingCarouselContainer.nativeElement, this.upcomingItems, 'upcoming');
  }

  // Méthode générique pour démarrer le carrousel
  startCarousel(container: HTMLElement, items: QueryList<ElementRef>, type: string): void {
    const totalItems = items.length;
    let currentIndex = 0;
    const interval = 5000; // 5 secondes

    this.slideInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % totalItems;
      this.updateCarousel(container, currentIndex, items);
    }, interval);
  }

  // Méthode pour mettre à jour la position du carrousel
  updateCarousel(container: HTMLElement, index: number, items: QueryList<ElementRef>): void {
    const itemWidth = items.first.nativeElement.offsetWidth;
    const offset = -index * itemWidth;
    this.renderer.setStyle(container.querySelector('.carousel-wrapper'), 'transform', `translateX(${offset}px)`);

    // Mise à jour de l'index pour la navigation manuelle
    if (container === this.resultsCarouselContainer.nativeElement) {
      this.currentResultIndex = index;
    } else if (container === this.upcomingCarouselContainer.nativeElement) {
      this.currentUpcomingIndex = index;
    }
  }

  // Navigation manuelle
  manualSlide(direction: 'next' | 'prev', type: string): void {
    let currentIndex = 0;
    let totalItems = 0;
    let container!: HTMLElement;
    let items!: QueryList<ElementRef>;

    if (type === 'results') {
      currentIndex = this.currentResultIndex;
      totalItems = this.resultsItems.length;
      container = this.resultsCarouselContainer.nativeElement;
      items = this.resultsItems;
    } else if (type === 'upcoming') {
      currentIndex = this.currentUpcomingIndex;
      totalItems = this.upcomingItems.length;
      container = this.upcomingCarouselContainer.nativeElement;
      items = this.upcomingItems;
    }

    if (direction === 'next') {
      currentIndex = (currentIndex + 1) % totalItems;
    } else {
      currentIndex = (currentIndex - 1 + totalItems) % totalItems;
    }

    this.updateCarousel(container, currentIndex, items);
  }
}