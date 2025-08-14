import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculateService } from './calculate-service';

@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.scss',
})
export class UserInput {
  constructor(private calculateService: CalculateService) {}
  calculate = output<void>();

  initalInvestment: number = 0;
  annualInvestment: number = 0;
  expectedReturn: number = 0;
  duration: number = 0;

  onCalculate() {
    this.calculate.emit();
    this.calculateService.calculate(
      this.initalInvestment,
      this.annualInvestment,
      this.expectedReturn,
      this.duration
    );
    this.initalInvestment = 0;
    this.annualInvestment = 0;
    this.expectedReturn = 0;
    this.duration = 0;
  }
}
