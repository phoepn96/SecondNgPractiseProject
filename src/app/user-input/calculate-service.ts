import { Injectable } from '@angular/core';
import { calculatedData } from './calculation-data.model';

@Injectable({
  providedIn: 'root',
})
export class CalculateService {
  calculatedData: calculatedData[] = [];

  calculate(
    initalInvestment: number,
    annualInvestment: number,
    expectedReturn: number,
    duration: number
  ): void {
    this.calculatedData = [];
    let totalInterest = 0;
    let investedCapital: number = initalInvestment + annualInvestment;
    for (let i = 1; i <= duration; i++) {
      let interestYear = investedCapital * (expectedReturn / 100);
      totalInterest += interestYear;
      this.calculatedData.push({
        year: i,
        investmentValue: investedCapital + totalInterest,
        interestYear: interestYear,
        totalInterest: totalInterest,
        investedCapital: investedCapital,
      });
      investedCapital += annualInvestment;
    }
  }

  get calculatedDataArr() {
    return this.calculatedData;
  }
}
