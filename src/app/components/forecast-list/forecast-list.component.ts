import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IForecastItem } from '~interfaces/forecast.interface';
import { ForecastItemComponent } from '~components/forecast-item/forecast-item.component';

@Component({
  selector: 'app-forecast-list',
  templateUrl: './forecast-list.component.html',
  imports: [ForecastItemComponent],
  styleUrls: ['./forecast-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForecastListComponent {
  public forecastList = input.required<IForecastItem[]>();
}
