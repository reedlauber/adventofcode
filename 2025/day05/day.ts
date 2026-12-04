import { DayBase } from '../../utils';

type Range = [min: number, max: number];

class Day extends DayBase {
  getRangesAndIngredients(): [Range[], number[]] {
    const ranges: Range[] = [];
    const ingredients: number[] = [];

    let rangesComplete = false;

    this.lines.forEach((line) => {
      if (line === '') {
        rangesComplete = true;
        return;
      }

      if (!rangesComplete) {
        const [min, max] = line.split('-').map(Number);
        ranges.push([min, max]);
      } else {
        ingredients.push(Number(line));
      }
    });

    return [ranges, ingredients];
  }

  getFreshIngredients(ranges: Range[], ingredients: number[]): number[] {
    return ingredients.filter((ingredient) =>
      ranges.some(([min, max]) => ingredient >= min && ingredient <= max)
    );
  }

  getMergedRanges(ranges: Range[]): Range[] {
    const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);
    const mergedRanges: Range[] = [];

    for (const currentRange of sortedRanges) {
      if (mergedRanges.length === 0) {
        mergedRanges.push(currentRange);
        continue;
      }

      const lastMergedRange = mergedRanges[mergedRanges.length - 1];

      if (currentRange[0] <= lastMergedRange[1] + 1) {
        lastMergedRange[1] = Math.max(lastMergedRange[1], currentRange[1]);
      } else {
        mergedRanges.push(currentRange);
      }
    }

    return mergedRanges;
  }

  getFreshIds(ranges: Range[]): number {
    let count = 0;

    const merged = this.getMergedRanges(ranges);

    merged.forEach(([min, max]) => {
      count += max - min + 1;
    });

    return count;
  }

  step1() {
    const [ranges, ingredients] = this.getRangesAndIngredients();
    const freshIngredients = this.getFreshIngredients(ranges, ingredients);
    return freshIngredients.length;
  }

  step2() {
    const [ranges, ingredients] = this.getRangesAndIngredients();
    const count = this.getFreshIds(ranges);
    return count;
  }
}

export { Day };
