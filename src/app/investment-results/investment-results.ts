import { Component } from '@angular/core';
import { CalculateService } from '../user-input/calculate-service';

@Component({
  selector: 'app-investment-results',
  imports: [],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.scss',
})
export class InvestmentResults {
  constructor(private calculateService: CalculateService) {}

  get calculatedData() {
    return this.calculateService.calculatedDataArr;
  }
}
