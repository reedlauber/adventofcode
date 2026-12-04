import { DayBase } from '../../utils';

interface Devices {
  [key: string]: string[];
}

class Day extends DayBase {
  devices: Devices = {};

  getDevices() {
    this.devices = this.lines.reduce<Devices>((acc, line) => {
      const [device, connections] = line.split(': ');
      acc[device] = connections.split(' ');
      return acc;
    }, {});
  }

  getPaths(id = 'you', path = '', paths: { [key: string]: true } = {}) {
    if (id === 'out') {
      paths[path] = true;
    }

    this.devices[id]?.forEach((connected) => {
      this.getPaths(`${connected}`, `${path}/${connected}`, paths);
    });
  }

  getSvrPaths(
    start = 'svr',
    end = 'out',
    path = '',
    paths: { [key: string]: true } = {}
  ) {
    this.devices[start]?.forEach((connected) => {
      if (path.includes(connected)) return;

      if (connected === end) {
        paths[`${path}/${connected}`] = true;
        return;
      }

      this.getSvrPaths(connected, end, `${path}/${connected}`, paths);
    });
  }

  cache: { [key: string]: number } = {};

  getSvrPaths2(start: string, end: string) {
    const key = `${start}-${end}`;
    if (this.cache[key] !== undefined) {
      return this.cache[key];
    }

    let paths = 0;

    if (start === end) {
      console.log('found path to', end);
      return 1;
    }

    if (start === 'out') {
      return 0;
    }

    this.devices[start]?.forEach((connected) => {
      paths += this.getSvrPaths2(connected, end);
    });

    this.cache[key] = paths;

    return paths;
  }

  step1() {
    this.getDevices();
    const paths: { [key: string]: true } = {};
    this.getPaths('you', 'you', paths);
    return Object.keys(paths).length;
  }

  step2() {
    this.getDevices();

    return (
      this.getSvrPaths2('svr', 'fft') *
        this.getSvrPaths2('fft', 'dac') *
        this.getSvrPaths2('dac', 'out') +
      this.getSvrPaths2('svr', 'dac') *
        this.getSvrPaths2('dac', 'fft') *
        this.getSvrPaths2('fft', 'out')
    );

    // console.log(devices);
    // const svrFftPaths: { [key: string]: true } = {};
    // this.getSvrPaths(devices, 'svr', 'fft', 'svr', svrFftPaths);
    // const fftDacPaths: { [key: string]: true } = {};
    // this.getSvrPaths(devices, 'fft', 'dac', 'fft', fftDacPaths);
    // const dacOutPaths: { [key: string]: true } = {};
    // this.getSvrPaths(devices, 'dac', 'out', 'dac', dacOutPaths);
    // console.log(svrFftPaths);
    // console.log(fftDacPaths);
    // console.log(dacOutPaths);

    // return (
    //   Object.keys(svrFftPaths).length *
    //   Object.keys(fftDacPaths).length *
    //   Object.keys(dacOutPaths).length
    // );
  }
}

export { Day };
