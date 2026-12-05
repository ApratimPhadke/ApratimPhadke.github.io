// Hand-written block diagrams as data. Rendered by BlockDiagram.astro.
// Only facts from the brief appear in labels; interfaces I was not told are left unlabelled.
export type Kind = 'mcu' | 'power' | 'note' | 'ext' | 'group';
export interface DNode { id: string; x: number; y: number; w: number; h: number; lines: string[]; kind?: Kind; title?: string }
export interface DEdge { from: string; to: string; label?: string; dashed?: boolean }
export interface Spec { w: number; h: number; alt: string; caption: string; nodes: DNode[]; edges: DEdge[] }

const n = (id: string, x: number, y: number, w: number, h: number, lines: string[], kind?: Kind): DNode => ({ id, x, y, w, h, lines, kind });

export const diagrams: Record<string, Spec> = {
  humanoid: {
    w: 420, h: 416,
    alt: 'Block diagram: Axon SBC drives a USB-CAN adapter to two RS04 shoulders and an ESP32/STM32 CAN layer to daisy-chained RS02 joints; a 48 to 12 V DC-DC feeds gripper and neck servos; a fault on any motor stops all arms, returns them home together, then holds.',
    caption: 'FIG. 1  Arm electronics and fault reaction (simplified).',
    nodes: [
      n('sbc', 110, 10, 200, 44, ['Vicharak Axon SBC', 'Python program'], 'mcu'),
      n('usb', 10, 100, 180, 44, ['RobStride', 'USB-CAN adapter']),
      n('mcu', 230, 100, 180, 44, ['ESP32 / STM32', '+ CJMCU-2551'], 'mcu'),
      n('rs04', 10, 190, 180, 44, ['2x RS04', 'shoulders']),
      n('rs02', 230, 190, 180, 44, ['RS02 joints,', 'daisy-chained per arm']),
      n('dc', 10, 276, 180, 44, ['48 -> 12 V', 'DC-DC converter'], 'power'),
      n('rail', 230, 276, 180, 44, ['12 V rail:', 'gripper + neck servos'], 'power'),
      n('fault', 10, 346, 400, 62, ['Fault on ANY motor:', 'every arm stops -> all return home slowly,', 'together -> hold until operator clears'], 'note'),
    ],
    edges: [
      { from: 'sbc', to: 'usb' }, { from: 'sbc', to: 'mcu' },
      { from: 'usb', to: 'rs04', label: 'CAN' }, { from: 'mcu', to: 'rs02', label: 'CAN' },
      { from: 'dc', to: 'rail' },
    ],
  },
  mos6502: {
    w: 420, h: 330,
    alt: 'Diagram: the mos6502 C++ instruction-set model, its run6502 CLI and bench_cpu, and the four verification suites: ctest, Klaus Dormann functional test, Bruce Clark decimal-mode test, and mutation testing.',
    caption: 'FIG. 1  mos6502 and the evidence around it.',
    nodes: [
      n('core', 110, 10, 200, 44, ['mos6502 core', 'C++, cycle-counted'], 'mcu'),
      n('cli', 10, 96, 180, 36, ['run6502 CLI']),
      n('bench', 230, 96, 180, 36, ['bench_cpu']),
      { id: 'ver', x: 10, y: 170, w: 400, h: 150, lines: [], kind: 'group', title: 'verification' },
      n('t1', 24, 200, 172, 44, ['ctest', '87 tests']),
      n('t2', 224, 200, 172, 44, ['Klaus Dormann', 'functional test']),
      n('t3', 24, 260, 172, 44, ['Bruce Clark', 'decimal-mode test']),
      n('t4', 224, 260, 172, 44, ['mutation testing', '18 mutants']),
    ],
    edges: [{ from: 'core', to: 'cli' }, { from: 'core', to: 'bench' }, { from: 'core', to: 'ver', dashed: true }],
  },
  kronos: {
    w: 420, h: 300,
    alt: 'Diagram: KRONOS tasks are switched by PendSV on a Cortex-M4 STM32F407, with MPU task isolation and DWT cycle profiling alongside, ported to a TI LaunchPad; KRONOS-W adds an EDF kernel and Python schedulability checker.',
    caption: 'FIG. 1  KRONOS layers (simplified).',
    nodes: [
      n('tasks', 10, 10, 190, 44, ['Preemptive tasks', 'EDF scheduling']),
      n('pend', 10, 86, 190, 36, ['PendSV context switch']),
      n('hw', 10, 162, 190, 44, ['Cortex-M4', 'STM32F407'], 'mcu'),
      n('mpu', 230, 10, 180, 36, ['MPU task isolation']),
      n('dwt', 230, 86, 180, 36, ['DWT cycle profiling']),
      n('ti', 230, 162, 180, 44, ['Port: TI LaunchPad'], 'ext'),
      n('w', 10, 240, 400, 50, ['KRONOS-W (extension):', 'EDF kernel + Python schedulability checker'], 'note'),
    ],
    edges: [
      { from: 'tasks', to: 'pend' }, { from: 'pend', to: 'hw' },
      { from: 'mpu', to: 'tasks', dashed: true }, { from: 'dwt', to: 'pend', dashed: true }, { from: 'hw', to: 'ti', dashed: true, label: 'port' },
    ],
  },
  vrmts: {
    w: 420, h: 300,
    alt: 'Diagram of four Linux tools: the VRMTS motor debugging CLI; ros2_control with the vrmts_hardware plugin driving RobStride RS02/RS04 and Feetech ST3215 motors; a C++ SocketCAN driver for RobStride actuators; and a Modbus RTU CLI for a Leadshine ELD2-RS7010 servo drive.',
    caption: 'FIG. 1  Linux motor tooling (company code, private).',
    nodes: [
      n('vrmts', 10, 10, 400, 40, ['VRMTS: motor-control / debugging CLI'], 'mcu'),
      n('r2c', 10, 80, 120, 44, ['ros2_control']),
      n('plug', 150, 80, 120, 44, ['vrmts_hardware', 'plugin']),
      n('mot', 290, 80, 120, 44, ['RS02 / RS04,', 'Feetech ST3215']),
      n('scan', 10, 150, 120, 44, ['SocketCAN', 'C++ driver']),
      n('rob', 150, 150, 120, 44, ['RobStride', 'actuators']),
      n('mod', 10, 220, 120, 44, ['Modbus RTU', 'CLI']),
      n('lead', 150, 220, 160, 44, ['Leadshine ELD2-', 'RS7010 servo drive']),
    ],
    edges: [{ from: 'r2c', to: 'plug' }, { from: 'plug', to: 'mot' }, { from: 'scan', to: 'rob' }, { from: 'mod', to: 'lead' }],
  },
  duke: {
    w: 420, h: 380,
    alt: 'Diagram: Bosch Motronic ECU and Bosch 9MB ABS module on the KTM Duke 390 CAN bus, tapped at the 4-wire diagnostic connector through a CJMCU-2551 transceiver into an ESP32 that serves a web dashboard.',
    caption: 'FIG. 1  duke390dash signal path.',
    nodes: [
      n('ecu', 10, 10, 180, 44, ['Bosch Motronic', 'ECU']),
      n('abs', 230, 10, 180, 44, ['Bosch 9MB', 'ABS module']),
      n('conn', 110, 100, 200, 44, ['4-wire diagnostic', 'connector'], 'ext'),
      n('xcvr', 110, 170, 200, 44, ['CJMCU-2551', 'CAN transceiver']),
      n('esp', 110, 240, 200, 44, ['ESP32', 'bus logger'], 'mcu'),
      n('web', 110, 310, 200, 52, ['Web dashboard', 'faults flagged at key-on']),
    ],
    edges: [{ from: 'ecu', to: 'conn' }, { from: 'abs', to: 'conn' }, { from: 'conn', to: 'xcvr', label: 'CAN' }, { from: 'xcvr', to: 'esp' }, { from: 'esp', to: 'web' }],
  },
  sar: {
    w: 420, h: 400,
    alt: 'Flow diagram: SystemVerilog model, UVM testbench for the control FSM run on Synopsys VCS and Aldec Riviera-PRO, synthesis, KLayout floorplan, then routing and DRC/LVS in Cadence Virtuoso, on Sky130.',
    caption: 'FIG. 1  RTL-to-GDS flow with UVM verification on Sky130.',
    nodes: [
      n('rtl', 110, 10, 200, 44, ['SystemVerilog model', 'validated first'], 'mcu'),
      n('uvm', 110, 80, 200, 44, ['UVM testbench (control FSM)', 'VCS + Riviera-PRO']),
      n('syn', 110, 150, 200, 36, ['Synthesis']),
      n('fp', 110, 216, 200, 36, ['Floorplan (KLayout)']),
      n('rt', 110, 282, 200, 44, ['Routing, DRC / LVS', 'Cadence Virtuoso']),
      n('pdk', 110, 356, 200, 32, ['PDK: Sky130'], 'ext'),
    ],
    edges: [{ from: 'rtl', to: 'uvm' }, { from: 'uvm', to: 'syn' }, { from: 'syn', to: 'fp' }, { from: 'fp', to: 'rt' }],
  },
  ronan: {
    w: 420, h: 330,
    alt: 'Diagram: Verilog RTL of a quad-core RV32IM processor with a hybrid TAGE-perceptron branch predictor, six simulated core/predictor configurations including a DarkRISCV baseline, and a Python comparison.',
    caption: 'FIG. 1  RONAN design and evaluation flow.',
    nodes: [
      n('rtl', 110, 10, 200, 56, ['Verilog RTL', 'quad-core RV32IM'], 'mcu'),
      n('bp', 110, 96, 200, 44, ['Hybrid TAGE-', 'perceptron predictor']),
      n('cfg', 110, 170, 200, 56, ['6 configurations', 'incl. DarkRISCV baseline']),
      n('py', 110, 256, 200, 44, ['Python comparison', 'of results']),
    ],
    edges: [{ from: 'rtl', to: 'bp' }, { from: 'bp', to: 'cfg' }, { from: 'cfg', to: 'py' }],
  },
  lna: {
    w: 420, h: 300,
    alt: 'Diagram: RF input into an inductively degenerated input device, then a cascode device, to RF output; 2.4 GHz, Sky130, simulated in ngspice.',
    caption: 'FIG. 1  LNA signal path (block level).',
    nodes: [
      n('in', 110, 10, 200, 36, ['RF in, 2.4 GHz']),
      n('deg', 110, 80, 200, 44, ['Inductively degenerated', 'input device'], 'mcu'),
      n('cas', 110, 158, 200, 36, ['Cascode device']),
      n('out', 110, 228, 200, 36, ['RF out']),
    ],
    edges: [{ from: 'in', to: 'deg' }, { from: 'deg', to: 'cas' }, { from: 'cas', to: 'out' }],
  },
  sram: {
    w: 420, h: 280,
    alt: 'Diagram of a 6T SRAM cell: word line gates two access transistors that connect the bit lines to a pair of cross-coupled inverters.',
    caption: 'FIG. 1  6T SRAM cell (block level).',
    nodes: [
      n('wl', 110, 10, 200, 36, ['Word line (WL)']),
      n('acc', 110, 80, 200, 44, ['2 access', 'transistors']),
      n('inv', 110, 158, 200, 44, ['2 cross-coupled', 'inverters (storage)'], 'mcu'),
      n('bl', 310, 80, 100, 44, ['BL / BLB'], 'ext'),
    ],
    edges: [{ from: 'wl', to: 'acc' }, { from: 'acc', to: 'inv' }, { from: 'bl', to: 'acc' }],
  },
  reflex: {
    w: 420, h: 360,
    alt: 'Diagram: an AI controller sends commands through a hard-real-time QNX guardian on a Raspberry Pi 4 to the actuator; tested first on a ball-and-beam rig, then on a tendon-driven wearable rehab glove.',
    caption: 'FIG. 1  Reflex: guardian between controller and actuator.',
    nodes: [
      n('ai', 110, 10, 200, 36, ['AI controller']),
      n('qnx', 110, 80, 200, 56, ['QNX guardian', 'hard real-time, Raspberry Pi 4'], 'mcu'),
      n('act', 110, 170, 200, 36, ['Actuator']),
      n('rig', 10, 250, 180, 44, ['Stage 1:', 'ball-and-beam rig'], 'ext'),
      n('glove', 230, 250, 180, 44, ['Stage 2: tendon-driven', 'rehab glove'], 'ext'),
    ],
    edges: [{ from: 'ai', to: 'qnx' }, { from: 'qnx', to: 'act' }, { from: 'act', to: 'rig', dashed: true }, { from: 'act', to: 'glove', dashed: true }],
  },
};
