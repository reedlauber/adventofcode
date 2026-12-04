import { DayBase } from '../../utils';

type Computer = string;
type Connection = [Computer, Computer];
type TriGroup = [Computer, Computer, Computer];
type ComputerGroup = Computer[];
interface Computers {
  [key: string]: Computer[];
}
interface ConnectionMap {
  [key: string]: boolean;
}

class Day extends DayBase {
  getConnections(): [ConnectionMap, Computers] {
    const map: ConnectionMap = {};

    const connections = this.lines.map<Connection>((line) => {
      const [first, second] = line.split('-');
      return [first, second];
    });

    const computers: Computers = {};

    connections.forEach(([first, second]) => {
      if (!computers[first]) {
        computers[first] = [];
      }
      if (!computers[second]) {
        computers[second] = [];
      }
      computers[first].push(second);
      computers[second].push(first);

      map[`${first}-${second}`] = true;
      map[`${second}-${first}`] = true;
    });

    return [map, computers];
  }

  getConnectedTriGroups(computers: Computers): TriGroup[] {
    const groups: TriGroup[] = [];
    const lookup: { [key: string]: boolean } = {};

    Object.entries(computers).forEach(([computer, connections]) => {
      connections.forEach((id) => {
        const connected = computers[id];

        if (!connected) return;

        connected.forEach((secondaryId) => {
          if (connections.includes(secondaryId)) {
            const group: TriGroup = [
              computer,
              id,
              secondaryId,
            ].sort() as TriGroup;
            const groupKey = group.join(',');

            if (lookup[groupKey]) return;

            lookup[groupKey] = true;
            groups.push(group);
          }
        });
      });
    });

    return groups.filter((group) => group.some((id) => id[0] === 't'));
  }

  getConnectedGroups(computers: Computers, map: ConnectionMap) {
    const groups: ComputerGroup[] = [];

    Object.entries(computers).forEach(([computer, connections]) => {
      if (computer !== 'ka') return;
      console.log(
        `Checking computer ${computer} with connections: ${connections.join(
          ','
        )}`
      );

      connections.forEach((cn) => {
        console.log(`  Checking: ${cn}`);
        const remaining = connections.filter((c) => c !== cn);
        const expected = remaining.map((c) => `${cn}-${c}`);
        const cnc = computers[cn];
      });

      const group: ComputerGroup = [computer];

      groups.push(group);
    });

    console.log('\nGroups found:');
    console.log(groups.map((group) => group.join(',')).join('\n'));

    const largest = Math.max(...groups.map((g) => g.length));
    return groups.filter((g) => g.length === largest)[0];
  }

  step1() {
    const [map, computers] = this.getConnections();
    const groups = this.getConnectedTriGroups(computers);
    // groups.forEach((group) => console.log(group.join(',')));
    return groups.length;
  }

  step2() {
    const [map, computers] = this.getConnections();
    const groups = this.getConnectedGroups(computers, map);
    console.log(groups.join(','));
    return ''; //groups;
  }
}

export { Day };
