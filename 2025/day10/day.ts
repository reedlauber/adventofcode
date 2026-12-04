import { DayBase } from '../../utils';

interface Machine {
  buttons: number[][];
  indicators: boolean[];
  target: boolean[];
}

class Day extends DayBase {
  getMachines() {
    return this.lines.map<Machine>((line) => {
      const [pre, rest] = line.split('] (');
      const [mid] = rest.split(' {');
      const target = pre
        .substring(1)
        .split('')
        .map((c) => c === '#');
      const indicators = target.map(() => false);
      const buttons = mid.split(' ').map((grp) =>
        grp
          .substring(1, grp.length - 1)
          .split(',')
          .map(Number)
      );

      return {
        buttons,
        indicators,
        target,
      };
    });
  }

  getButtonScores(machine: Machine) {
    /*
     Target:  [.##.]
     Current: [0000]
     Diff:    [1001]
     */
    const diff = machine.target.map((t, i) => t === machine.indicators[i]);

    const buttonScores = machine.buttons
      .map<{ index: number; score: number }>((button, i) => ({
        index: i,
        score: button.reduce((acc, pos) => (diff[pos] ? acc - 1 : acc + 1), 0),
      }))
      .sort((a, b) => b.score - a.score);

    console.log('Diff:', diff);
    console.log('Button scores:', buttonScores);

    return buttonScores;
  }

  getBestButton(machine: Machine) {
    return this.getButtonScores(machine)[0].index;
  }

  getUpdatedIndicators(machine: Machine, buttonIndex: number): boolean[] {
    const newIndicators = [...machine.indicators];
    for (const pos of machine.buttons[buttonIndex]) {
      newIndicators[pos] = !newIndicators[pos];
    }
    return newIndicators;
  }

  getMachinePresses(machine: Machine) {
    let presses = 0;

    while (machine.indicators.some((ind, i) => ind !== machine.target[i])) {
      const bestButton = this.getBestButton(machine);
      console.log(
        `Before: ${machine.indicators.map((b) => (b ? '#' : '.')).join('')}`
      );
      console.log(
        `Pressing button [${bestButton}] ${machine.buttons[bestButton]}`
      );
      machine.indicators = this.getUpdatedIndicators(machine, bestButton);
      console.log(
        `After: ${machine.indicators
          .map((b) => (b ? '#' : '.'))
          .join('')}\n\n\n`
      );
      presses++;
    }

    return presses;
  }

  //   function parseButtons(requirement, buttons, lights, index, depth) {
  //     for (let i = index; i < buttons.length; i++) {
  //         const lights2 = lights.slice();
  //         for (const light of buttons[i]) {
  //             lights2[light] = !lights2[light];
  //         }
  //         if (lights2.every((x, j) => x == requirement[j])) return depth;
  //     }

  //     let minimum = 0;
  //     for (let i = index; i < buttons.length; i++) {
  //         const lights2 = lights.slice();
  //         for (const light of buttons[i]) {
  //             lights2[light] = !lights2[light];
  //         }
  //         const result = parseButtons(requirement, buttons, lights2, i + 1, depth + 1);
  //         if (minimum == 0 || (result > 0 && result < minimum)) minimum = result;
  //     }

  //     return minimum;
  // }

  getMachinePresses2(machine: Machine, index: number, depth: number): number {
    for (let i = index; i < machine.buttons.length; i++) {
      const indicators = [...machine.indicators];
      for (const pos of machine.buttons[i]) {
        indicators[pos] = !indicators[pos];
      }
      if (indicators.every((x, j) => x === machine.target[j])) return depth + 1;
    }

    let minimum = 0;
    for (let i = index; i < machine.buttons.length; i++) {
      const indicators = [...machine.indicators];
      for (const pos of machine.buttons[i]) {
        indicators[pos] = !indicators[pos];
      }
      const result = this.getMachinePresses2(
        { ...machine, indicators },
        i + 1,
        depth + 1
      );
      if (minimum === 0 || (result > 0 && result < minimum)) minimum = result;
    }

    return minimum;
  }

  getPresses(machines: Machine[]) {
    return machines.map((machine) => this.getMachinePresses2(machine, 0, 1));
  }

  step1() {
    const machines = this.getMachines();
    console.log(machines);
    const presses = this.getPresses(machines);
    return presses.join(', ');
  }

  step2() {
    return '';
  }
}

export { Day };
