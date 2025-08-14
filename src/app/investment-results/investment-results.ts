import { Component } from '@angular/core';
import { CalculateService } from '../user-input/calculate-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investment-results',
  imports: [CurrencyPipe],
  templateUrl: './investment-results.html',
  styleUrl: './investment-results.scss',
})
export class InvestmentResults {
  constructor(private calculateService: CalculateService) {}

  get calculatedData() {
    return this.calculateService.calculatedDataArr;
  }
}
