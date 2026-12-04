import {
  createGridFromLines,
  eachSurrounding,
  DayBase,
  type GridCellKey,
  type Grid,
  type GridCoords,
} from '../../utils';

class Day extends DayBase {
  getAccessibleRolls(grid: Grid<string>) {
    let accessible: GridCoords[] = [];

    grid.cells.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell !== '@') return;

        let nearbyCount = 0;

        eachSurrounding(grid, [y, x], (cell) => {
          if (cell === '@') {
            nearbyCount++;
          }
        });

        if (nearbyCount < 4) {
          accessible.push([y, x]);
        }
      });
    });

    return accessible;
  }

  getRemovableRoles(grid: Grid<string>) {
    let removable: GridCoords[] = [];

    while (true) {
      const accessible = this.getAccessibleRolls(grid);

      if (!accessible.length) {
        break;
      }

      removable.push(...accessible);

      accessible.forEach((coords) => {
        grid.cells[coords[0]][coords[1]] = '.';
      });
    }

    return removable;
  }

  step1() {
    const grid = createGridFromLines(this.lines);
    const accessible = this.getAccessibleRolls(grid);
    return accessible.length;
  }

  step2() {
    const grid = createGridFromLines(this.lines);
    const removable = this.getRemovableRoles(grid);
    return removable.length;
  }
}

export { Day };
