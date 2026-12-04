import {
  cloneGrid,
  createGridFromLines,
  DayBase,
  getAtCoords,
  type Grid,
  type GridCellKey,
  type GridCoords,
  printGrid,
} from '../../utils';

class Day extends DayBase {
  getStart(grid: Grid): GridCoords {
    return [0, grid.cells[0].indexOf('S')];
  }

  getSplits(grid: Grid, position: GridCoords) {
    let splits = 0;

    const below: GridCoords = [position[0] + 1, position[1]];

    const belowValue = getAtCoords(grid, below);

    if (belowValue === '.') {
      grid.cells[below[0]][below[1]] = '|';
      splits += this.getSplits(grid, below);
    } else if (belowValue === '^') {
      splits += 1;
      const belowSides: GridCoords[] = [
        [below[0], below[1] - 1],
        [below[0], below[1] + 1],
      ];

      belowSides.forEach((side) => {
        splits += this.getSplits(grid, side);
      });
    }

    return splits;
  }

  getQuantumPaths(
    grid: Grid,
    position: GridCoords,
    cache: { [key: GridCellKey]: number } = {}
  ) {
    let splits = 0;

    const below: GridCoords = [position[0] + 1, position[1]];
    const belowKey: GridCellKey = `${below[0]},${below[1]}`;
    const belowValue = getAtCoords(grid, below);

    if (cache[belowKey] !== undefined) {
      return cache[belowKey];
    }

    if (belowValue === '.') {
      grid.cells[below[0]][below[1]] = '|';
      splits += this.getQuantumPaths(grid, below, cache);
    } else if (belowValue === '^') {
      const belowSides: GridCoords[] = [
        [below[0], below[1] - 1],
        [below[0], below[1] + 1],
      ];

      let childSplits = 0;
      belowSides.forEach((side) => {
        const pathGrid = cloneGrid(grid);
        childSplits += this.getQuantumPaths(pathGrid, side, cache);
      });
      cache[belowKey] = childSplits;
      splits += childSplits;
    } else {
      // printGrid(grid);
      // console.log(path + '\n');
      splits += 1;
    }

    return splits;
  }

  step1() {
    const grid = createGridFromLines(this.lines);
    const start = this.getStart(grid);
    const splits = this.getSplits(grid, start);
    return splits;
  }

  step2() {
    const grid = createGridFromLines(this.lines);
    const start = this.getStart(grid);
    const paths = this.getQuantumPaths(grid, start);
    return paths;
  }
}

export { Day };
