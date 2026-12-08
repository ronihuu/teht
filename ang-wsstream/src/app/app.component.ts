/* Angular-client joka käyttää websocket-serviceä
Websocket-serveriltä tuleva datastream on haettu
Angular-templaattiin kahdella eri tavalla.
*/

import { Component, OnInit } from '@angular/core';
import { WebsocketService } from './websocket.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto'; // chart.js on asennettu npm:llä

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  realtimedata!: string; // Haetaan tähän stringinä.
  realtimedata2!: Observable<string>; // Haetaan tähän observablena.
  chart!: Chart;
  chartData: number[] = [];

  constructor(private wsService: WebsocketService) {
    //lähtöarvo diagrammille, jotta se piirtyy heti
    this.chartData = [20];
  }

  ngOnInit() {
    // kaksi tapaa hakea realtimedata

    // Haetaan observable servicestä, tilataan se ja otetaan data
    // ulos observablesta muuttujaan realtimedata
    this.wsService.createSocketObservable().subscribe((data) => {
      this.realtimedata = data;
      // tässä voisi päivittää diagrammia this.realtimedata:lla
      this.updateChart(this.realtimedata);
    });
    this.chart = new Chart('chartId', {
      type: 'line',
      data: {
        labels: [0, 3, 6, 9, 12, 15, 18, 21, 24],
        datasets: [
          {
            data: this.chartData,
            label: 'Lämpötila',
            borderColor: '#3e95cd',
            fill: false,
          },
        ],
      },
      options: {},
    });
  }
  // funktio joka päivittää diagrammin datan ja piirtää sen uudelleen
  // funktio jatkaa diagrammin x-akselin arvoja 3:lla ja lisää uuden datan
  updateChart(realtimeData: string) {
    const labels = this.chart.data.labels;
    labels?.push(Number(labels[labels.length - 1]) + 3);
    this.chartData.push(Number(realtimeData));
    this.chart.update();
  }
}

// haetaan observable servicestä ja sijoitetaan se
// muuttujaan realtimedata2
//this.realtimedata2 = this.wsService.createSocketObservable();
