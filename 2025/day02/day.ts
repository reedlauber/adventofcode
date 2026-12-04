import { DayBase } from '../../utils';

class Day extends DayBase {
  getIdRanges() {
    return this.data.split(',').map<[number, number]>((range) => {
      const [min, max] = range.split('-').map(Number);
      return [min, max];
    });
  }

  getIsIdInvalid(id: string) {
    const isEven = id.length % 2 === 0;

    if (!isEven) return false;

    const half = id.length / 2;
    const part1 = id.slice(0, half);
    const part2 = id.slice(half);

    return part1 === part2;
  }

  getIsIdInvalid2(id: string) {
    const len = id.length;

    // if (id[0].repeat(len) === id) {
    //   return true;
    // }

    const half = Math.floor(len / 2);

    for (let size = 1; size <= half; size++) {
      const part1 = id.slice(0, size);
      const times = Math.floor(len / size);
      const repeated = part1.repeat(times);

      // if (id === '999') {
      //   console.log({ size, part1, repeated, id });
      // }

      if (repeated === id) {
        return true;
      }
    }

    return false;
  }

  getInvalidIds(ranges: [number, number][], step = 1) {
    const invalids: number[] = [];

    ranges.forEach(([min, max]) => {
      const rangeInvalids: number[] = [];
      for (let i = min; i <= max; i++) {
        if (step === 1 && this.getIsIdInvalid(i.toString())) {
          invalids.push(i);
          rangeInvalids.push(i);
        } else if (step === 2 && this.getIsIdInvalid2(i.toString())) {
          invalids.push(i);
          rangeInvalids.push(i);
        }
      }

      // console.log(
      //   `- ${min}-${max} has ${
      //     rangeInvalids.length
      //   } invalid IDs, ${rangeInvalids.join(' and ')}.`
      // );
    });

    return invalids;
  }

  getInvalidsSum(invalids: number[]) {
    return invalids.reduce((sum, id) => sum + id, 0);
  }

  step1() {
    const ranges = this.getIdRanges();
    const invalids = this.getInvalidIds(ranges);
    return this.getInvalidsSum(invalids).toString();
  }

  step2() {
    const ranges = this.getIdRanges();
    const invalids = this.getInvalidIds(ranges, 2);
    return this.getInvalidsSum(invalids).toString();
  }
}

export { Day };
