import { DayBase } from '../../utils';

class Day extends DayBase {
  getProblemAnswer(nums: number[], operation: string) {
    let answer = nums[0];

    for (let i = 1; i < nums.length; i++) {
      const num = nums[i];
      if (operation === '+') {
        answer += num;
      } else if (operation === '*') {
        answer *= num;
      }
    }

    return answer;
  }

  getAnswers(lines: number[][], operations: string[]) {
    const answers: number[] = [];

    for (let l = 0; l < lines[0].length; l++) {
      let nums: number[] = [];
      for (let n = 0; n < lines.length; n++) {
        nums.push(lines[n][l]);
      }

      let answer = this.getProblemAnswer(nums, operations[l]);

      answers.push(answer);
    }

    const sum = answers.reduce((a, b) => a + b, 0);

    return sum;
  }

  getProblems(): [nums: number[][], operation: string[]] {
    const numberLines = this.lines
      .slice(0, -1)
      .map((line) => line.split(' ').filter(Boolean).map(Number));

    const operations = this.lines.slice(-1)[0].split(' ').filter(Boolean);

    return [numberLines, operations];
  }

  getRTLAnswers(problems: [nums: number[], operation: string][]) {
    const answers = problems.map(([nums, operation]) =>
      this.getProblemAnswer(nums, operation)
    );

    const sum = answers.reduce((a, b) => a + b, 0);

    return sum;
  }

  getRTLProblems() {
    const numberLines = this.lines.slice(0, -1);
    const operationLine = this.lines.slice(-1)[0];

    const problems: [nums: number[], operation: string][] = [];

    let offset = 0;

    const operations = operationLine.replace(/ ([*+])/g, '-$1').split('-');

    // console.log(operations);

    for (let o = 0; o < operations.length; o++) {
      const operationBlock = operations[o];
      const operation = operationBlock[0];
      const length = operationBlock.length;

      // console.log(`operation: ${operation}, length: ${length}`);

      const nums: number[] = [];

      for (let x = 0; x < length; x++) {
        let num = '';
        for (let y = 0; y < numberLines.length; y++) {
          const v = numberLines[y][offset + x];

          // console.log(`Value at (${y}, ${offset + x}): '${v}'`);

          if (v !== ' ') {
            num += v;
          }
        }
        // console.log(`x: ${x}; num: ${num}`);
        nums.unshift(Number(num));
      }

      problems.push([nums, operation]);

      offset += length + 1;
    }

    return problems;
  }

  step1() {
    const [numberLines, operations] = this.getProblems();
    const answer = this.getAnswers(numberLines, operations);
    return answer;
  }

  step2() {
    const problems = this.getRTLProblems();
    const answer = this.getRTLAnswers(problems);
    return answer;
  }
}

export { Day };
