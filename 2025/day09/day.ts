import { DayBase, printGrid, type Grid, type GridCoords } from '../../utils';

type LineSegment = [GridCoords, GridCoords];

interface Rectangle {
  id: string;
  pt1: GridCoords;
  pt2: GridCoords;
  area: number;
}

class Day extends DayBase {
  getPoints() {
    return this.lines.map<GridCoords>((line) => {
      const [x, y] = line.split(',').map(Number);
      return [y, x];
    });
  }

  getLineSegments(points: GridCoords[]) {
    return points.map<LineSegment>((point, i) => {
      return [point, points[i + 1 === points.length ? 0 : i + 1]];
    });
  }

  getRectangles(points: GridCoords[]) {
    const rectangles: Rectangle[] = [];
    const complete: { [key: string]: boolean } = {};

    points.forEach((point1, i1) => {
      points.forEach((point2, i2) => {
        if (i1 === i2) return;

        const key = `${point1[1]},${point1[0]}|${point2[1]},${point2[0]}`;
        const reverseKey = `${point2[1]},${point2[0]}|${point1[1]},${point1[0]}`;

        if (complete[key] || complete[reverseKey]) return;

        const height = Math.abs(point2[0] - point1[0]) + 1;
        const width = Math.abs(point2[1] - point1[1]) + 1;
        const area = height * width;

        rectangles.push({
          id: key,
          pt1: point1,
          pt2: point2,
          area,
        });

        complete[key] = true;
        complete[reverseKey] = true;
      });
    });

    return rectangles;
  }

  pointsInRange(a1: number, a2: number, b1: number, b2: number) {
    return (
      !(a1 <= b1 && a1 <= b2 && a2 <= b1 && a2 <= b2) &&
      !(a1 >= b1 && a1 >= b2 && a2 >= b1 && a2 >= b2)
    );
  }

  edgesIntersect(rect: Rectangle, lines: LineSegment[]) {
    return lines.some(([[sy1, sx1], [sy2, sx2]]) => {
      return (
        this.pointsInRange(sy1, sy2, rect.pt1[0], rect.pt2[0]) &&
        this.pointsInRange(sx1, sx2, rect.pt1[1], rect.pt2[1])
      );
    });
  }

  getContainedRectangles(rectangles: Rectangle[], lines: LineSegment[]) {
    return rectangles.filter((rect) => !this.edgesIntersect(rect, lines));
  }

  step1() {
    const points = this.getPoints();
    const rectangles = this.getRectangles(points);
    const largest = rectangles.reduce(
      (max, rect) => (rect.area > max ? rect.area : max),
      0
    );
    return largest;
  }

  step2() {
    const points = this.getPoints();
    const lines = this.getLineSegments(points);
    const rectangles = this.getRectangles(points);
    const contained = this.getContainedRectangles(rectangles, lines);
    const largest = contained.reduce(
      (max, rect) => (rect.area > max ? rect.area : max),
      0
    );
    return largest;
  }
}

export { Day };
