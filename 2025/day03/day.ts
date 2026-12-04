import { DayBase } from '../../utils';

class Day extends DayBase {
  getBanks() {
    return this.lines.map((line) => line.split('').map(Number));
  }

  getBankMax(bank: number[], start = 0, end = bank.length) {
    const range = bank.slice(start, end);
    return range.reduce<[number, number]>(
      (acc, bat, i) => {
        if (bat > acc[0]) {
          acc[0] = bat;
          acc[1] = i + start;
        }
        return acc;
      },
      [range[0], start]
    );
  }

  getBankJoltage(bank: number[]) {
    const first = this.getBankMax(bank, 0, bank.length - 1);
    const second = this.getBankMax(bank, first[1] + 1);

    // console.log(`- For [${bank.join('')}] we got ${first[0]} and ${second[0]}`);

    return Number(`${first[0]}${second[0]}`);
  }

  getBankJoltage12(bank: number[]) {
    const b1 = this.getBankMax(bank, 0, bank.length - 11);
    const b2 = this.getBankMax(bank, b1[1] + 1, bank.length - 10);
    const b3 = this.getBankMax(bank, b2[1] + 1, bank.length - 9);
    const b4 = this.getBankMax(bank, b3[1] + 1, bank.length - 8);
    const b5 = this.getBankMax(bank, b4[1] + 1, bank.length - 7);
    const b6 = this.getBankMax(bank, b5[1] + 1, bank.length - 6);
    const b7 = this.getBankMax(bank, b6[1] + 1, bank.length - 5);
    const b8 = this.getBankMax(bank, b7[1] + 1, bank.length - 4);
    const b9 = this.getBankMax(bank, b8[1] + 1, bank.length - 3);
    const b10 = this.getBankMax(bank, b9[1] + 1, bank.length - 2);
    const b11 = this.getBankMax(bank, b10[1] + 1, bank.length - 1);
    const b12 = this.getBankMax(bank, b11[1] + 1);

    // console.log(
    //   `- For [${bank.join('')}] we got`,
    //   `${b1[0]}${b2[0]}${b3[0]}${b4[0]}${b5[0]}${b6[0]}${b7[0]}${b8[0]}${b9[0]}${b10[0]}${b11[0]}${b12[0]}`
    // );

    return Number(
      `${b1[0]}${b2[0]}${b3[0]}${b4[0]}${b5[0]}${b6[0]}${b7[0]}${b8[0]}${b9[0]}${b10[0]}${b11[0]}${b12[0]}`
    );
  }

  getBankJoltages(banks: number[][]) {
    return banks.map((bank) => this.getBankJoltage(bank));
  }

  getBankJoltages12(banks: number[][]) {
    return banks.map((bank) => this.getBankJoltage12(bank));
  }

  getJoltagesSum(joltages: number[]) {
    return joltages.reduce((sum, joltage) => sum + joltage, 0);
  }

  step1() {
    const banks = this.getBanks();
    const joltages = this.getBankJoltages(banks);
    return this.getJoltagesSum(joltages);
  }

  step2() {
    const banks = this.getBanks();
    const joltages = this.getBankJoltages12(banks);
    return this.getJoltagesSum(joltages);
  }
}

export { Day };
