import { Component, OnInit } from '@angular/core';
import { Serie } from '../../models/serie';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons: number = 0;

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe(
      (data: Serie[]) => {
        this.series = data;
        this.calculateAverageSeasons();
      },
      error => {
        console.error('Error fetching series:', error);
      }
    );
  }

  calculateAverageSeasons(): void {
    if (this.series.length === 0) {
      this.averageSeasons = 0;
      return;
    }
    
    const totalSeasons = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    this.averageSeasons = totalSeasons / this.series.length;
  }
}