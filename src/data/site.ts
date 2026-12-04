export const site = {
  name: 'Apratim Phadke',
  handle: 'apratim@pune',
  url: 'https://apratimphadke.github.io',
  headline: 'Electronics & embedded systems engineer — bare-metal firmware, CAN motor control, and silicon.',
  // TODO: two sub-line options; option A is live, option B is in TODO.md. Pick one.
  subline:
    'I write firmware and Linux tooling for real robots (industrial humanoids, AMRs) and design and verify circuits from RTL to layout.',
  location: 'Pune, India',
  role: 'E&TC engineering student (VIIT, 2027)',
  stack: 'C, C++, Python, SystemVerilog · STM32, ESP32, CAN, Linux',
  education: 'B.Tech, Electronics & Telecommunication Engineering, Vishwakarma Institute of Information Technology (VIIT), Pune',
  grad: '2027',
  cgpa: '8.41', // CONFIRM: exact value
  leadership: 'General Manager, IEEE VIIT Student Branch',
  github: 'https://github.com/ApratimPhadke',
  linkedin: 'https://www.linkedin.com/in/apratimphadke/',
  // email is assembled in the browser from these parts (see src/scripts/site.ts)
  emailUser: 'apratimphadkeprime',
  emailDomain: 'gmail.com',
  currently: [
    ['Open to', 'internships starting Dec 2026 – Feb 2027 · Pune preferred, also Bengaluru, Mumbai, Hyderabad'],
    ['Building', 'a QNX-guarded wearable rehab glove on Raspberry Pi 4'],
  ] as [string, string][],
  jobTitle: 'Electronics and Embedded Systems Engineering Intern',
};

export const trackLabels: Record<string, string> = {
  firmware: 'Firmware & RTOS',
  robotics: 'Robotics & Motor Control',
  linux: 'Embedded Linux',
  silicon: 'Silicon / VLSI',
  tools: 'Tools',
};

export const skills: { label: string; items: string; see?: string[] }[] = [
  { label: 'Languages', items: 'C, C++, Python, SystemVerilog, Verilog' },
  { label: 'Embedded', items: 'ARM Cortex-M (STM32F4, register-level), ESP32, RTOS internals, bootloaders', see: ['kronos-rtos', 'duke390dash', 'humanoid-arm-electronics'] },
  { label: 'Buses', items: 'CAN/TWAI, SocketCAN, Modbus RTU, UART/SPI/I2C', see: ['humanoid-arm-electronics', 'vrmts-ros2-control', 'duke390dash'] },
  { label: 'Linux', items: 'ROS2/ros2_control, BSP validation, GStreamer', see: ['vrmts-ros2-control'] },
  { label: 'Silicon', items: 'Sky130, Cadence Virtuoso, KLayout, ngspice, UVM/cocotb', see: ['sar-adc-sky130', 'lna-sky130', 'sram-6t'] },
  { label: 'Tools', items: 'PlatformIO, KiCad, Qt, MATLAB/Simulink, CODESYS, QNX', see: ['universal-emulator', 'qt-tools', 'seven-segment-pcb'] },
];
