import { DayBase } from '../../utils';

class Day extends DayBase {
  constructor(...args: ConstructorParameters<typeof DayBase>) {
    super(...args);
  }

  getZeros(start: number, steps: [string, number][]) {
    let value = start;
    let zeros = 0;

    for (const s of steps) {
      const num = s[1] > 99 ? s[1] % 100 : s[1];
      const change = s[0] === 'L' ? -1 * num : num;
      value += change;

      if (value < 0) {
        value += 100;
      } else if (value > 99) {
        value -= 100;
      }

      if (value === 0) {
        zeros += 1;
      }
    }

    return zeros;
  }

  getAllZeros(start: number, steps: [string, number][]) {
    let value = start;
    let zeros = 0;

    for (const s of steps) {
      const prev = value;
      const circuits = Math.floor(s[1] / 100);
      const num = s[1] > 99 ? s[1] % 100 : s[1];
      const change = s[0] === 'L' ? -1 * num : num;
      let additionalZeros = circuits;

      value += change;

      if (value < 0) {
        value += 100;

        if (prev !== 0 && value !== 0) {
          additionalZeros += 1;
        }
      } else if (value > 99) {
        value -= 100;

        if (prev !== 0 && value !== 0) {
          additionalZeros += 1;
        }
      }

      let message = `- The dial is rotated ${s[0]}${s[1]} to point at ${value}`;

      if (additionalZeros > 0) {
        message += `; during this rotation, it\n  points at 0 ${additionalZeros} time(s)`;
        zeros += additionalZeros;
      }

      console.log(message);

      if (value === 0) {
        zeros += 1;
      }
    }

    return zeros;
  }

  step1() {
    const steps = this.linesMap<[string, number]>((line) => [
      line[0],
      Number(line.substring(1)),
    ]);

    return this.getZeros(50, steps);
  }

  step2() {
    const steps = this.linesMap<[string, number]>((line) => [
      line[0],
      Number(line.substring(1)),
    ]);

    return this.getAllZeros(50, steps);
  }
}

export { Day };
