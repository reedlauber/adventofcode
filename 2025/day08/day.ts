import { DayBase } from '../../utils';

type BoxKey = `${number},${number},${number}`;
type Box = { id: BoxKey; coords: [number, number, number] };
type DistanceKey = `${BoxKey}|${BoxKey}`;
type Distances = { [key in DistanceKey]: number };
type Circuit = BoxKey[];
type Circuits = Circuit[];

class Day extends DayBase {
  getBoxes(): Box[] {
    return this.lines.map((line) => {
      const [x, y, z] = line.split(',').map(Number);
      const id: BoxKey = `${x},${y},${z}`;
      return {
        id,
        coords: [x, y, z],
      };
    });
  }

  getDistance(box1: Box, box2: Box) {
    return Math.sqrt(
      (box1.coords[0] - box2.coords[0]) ** 2 +
        (box1.coords[1] - box2.coords[1]) ** 2 +
        (box1.coords[2] - box2.coords[2]) ** 2
    );
  }

  getDistances(boxes: Box[]): Distances {
    const distances: Distances = {};

    boxes.forEach((box) => {
      boxes.forEach((otherBox) => {
        if (box.id === otherBox.id) return;
        const key: DistanceKey = `${box.id}|${otherBox.id}`;
        const key2: DistanceKey = `${otherBox.id}|${box.id}`;
        if (distances[key] || distances[key2]) {
          return;
        }
        distances[key] = this.getDistance(box, otherBox);
      });
    });

    return distances;
  }

  createCircuits(distances: Distances, limit = 10): Circuits {
    const sortedDistances = Object.entries(distances).sort((a, b) => {
      return a[1] - b[1];
    });
    // console.log(sortedDistances.slice(0, 20));

    const circuits: Circuits = [];

    let connections = 0;

    for (let i = 0; i < sortedDistances.length; i++) {
      const [key] = sortedDistances[i];
      const [box1Id, box2Id] = key.split('|') as [BoxKey, BoxKey];

      const box1Index = circuits.findIndex((circuit) =>
        circuit.includes(box1Id)
      );
      const box2Index = circuits.findIndex((circuit) =>
        circuit.includes(box2Id)
      );

      if (box1Index >= 0 && box2Index >= 0) {
        if (box1Index === box2Index) {
          console.log(
            `Connection ${box1Id.bold}|${box2Id.bold} exists in ${box1Index}. Skipping...`
          );
        } else {
          const mergedCircuit = [
            ...circuits[box1Index],
            ...circuits[box2Index],
          ];
          circuits.splice(Math.max(box1Index, box2Index), 1);
          circuits.splice(Math.min(box1Index, box2Index), 1);
          circuits.push(mergedCircuit);
          console.log(
            `Merging circuits ${box1Index} and ${box2Index} - [${circuits[
              circuits.length - 1
            ].join(' - ')}]`
          );
        }
      } else if (box1Index >= 0) {
        circuits[box1Index].push(box2Id);
        console.log(
          `Adding ${box2Id.bold} to circuit [${box1Index}] - [${circuits[
            box1Index
          ].join(' - ')}]`
        );
      } else if (box2Index >= 0) {
        circuits[box2Index].push(box1Id);
        console.log(
          `Adding ${box1Id.bold} to circuit [${box2Index}] - [${circuits[
            box2Index
          ].join(' - ')}]`
        );
      } else {
        console.log(
          `Creating new circuit with ${box1Id.bold} and ${box2Id.bold}`
        );
        circuits.push([box1Id, box2Id]);
      }

      if (++connections >= limit) {
        break;
      }
    }

    circuits.sort((a, b) => b.length - a.length);

    // console.log(circuits.slice(0, 10));

    return circuits;
  }

  createCompleteCircuit(boxes: Box[], distances: Distances): DistanceKey {
    const sortedDistances = Object.entries(distances).sort((a, b) => {
      return a[1] - b[1];
    });
    // console.log(sortedDistances.slice(0, 20));

    const circuits: Circuits = [];
    let completeKey: DistanceKey = '0,0,0|0,0,0';

    for (let i = 0; i < sortedDistances.length; i++) {
      const [key] = sortedDistances[i];
      const [box1Id, box2Id] = key.split('|') as [BoxKey, BoxKey];

      const box1Index = circuits.findIndex((circuit) =>
        circuit.includes(box1Id)
      );
      const box2Index = circuits.findIndex((circuit) =>
        circuit.includes(box2Id)
      );

      if (box1Index >= 0 && box2Index >= 0) {
        if (box1Index === box2Index) {
          // console.log(
          //   `Connection ${box1Id.bold}|${box2Id.bold} exists in ${box1Index}. Skipping...`
          // );
        } else {
          const mergedCircuit = [
            ...circuits[box1Index],
            ...circuits[box2Index],
          ];
          circuits.splice(Math.max(box1Index, box2Index), 1);
          circuits.splice(Math.min(box1Index, box2Index), 1);
          circuits.push(mergedCircuit);
          // console.log(
          //   `Merging circuits ${box1Index} and ${box2Index} - [${circuits[
          //     circuits.length - 1
          //   ].join(' - ')}]`
          // );
        }
      } else if (box1Index >= 0) {
        circuits[box1Index].push(box2Id);
        // console.log(
        //   `Adding ${box2Id.bold} to circuit [${box1Index}] - [${circuits[
        //     box1Index
        //   ].join(' - ')}]`
        // );
      } else if (box2Index >= 0) {
        circuits[box2Index].push(box1Id);
        // console.log(
        //   `Adding ${box1Id.bold} to circuit [${box2Index}] - [${circuits[
        //     box2Index
        //   ].join(' - ')}]`
        // );
      } else {
        // console.log(
        //   `Creating new circuit with ${box1Id.bold} and ${box2Id.bold}`
        // );
        circuits.push([box1Id, box2Id]);
      }

      if (circuits.length === 1 && circuits[0].length === boxes.length) {
        // console.log(
        //   `All boxes connected into a single circuit, using ${key.bold}`
        // );
        completeKey = key as DistanceKey;
        break;
      }
    }

    // circuits.sort((a, b) => b.length - a.length);

    // console.log(circuits.slice(0, 10));

    return completeKey;
  }

  getCircuitsFactor(circuits: Circuits) {
    return circuits
      .slice(0, 3)
      .reduce((acc, circuit) => acc * circuit.length, 1);
  }

  getCompleteCircuitFactor(completeKey: DistanceKey) {
    const [box1Id, box2Id] = completeKey.split('|') as [BoxKey, BoxKey];
    const [x1] = box1Id.split(',').map(Number);
    const [x2] = box2Id.split(',').map(Number);
    return x1 * x2;
  }

  step1() {
    const boxes = this.getBoxes();
    const distances = this.getDistances(boxes);
    const circuits = this.createCircuits(distances, this.isSample ? 10 : 1000);
    const factor = this.getCircuitsFactor(circuits);
    return factor;
  }

  step2() {
    const boxes = this.getBoxes();
    const distances = this.getDistances(boxes);
    const completeKey = this.createCompleteCircuit(boxes, distances);
    const factor = this.getCompleteCircuitFactor(completeKey);
    return factor;
  }
}

export { Day };
