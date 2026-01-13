import { Component, OnInit } from '@angular/core';
import { DashboardService } from 'src/Services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{


  stats = {
    members: 0,
    publications: 0,
    outils: 0,
    events: 0
  };

  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats.members = data.members.length;
        this.stats.publications = data.publications.length;
        this.stats.outils = data.outils.length;
        this.stats.events = data.events.length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement dashboard', err);
        this.loading = false;
      }
    });
  }


}
