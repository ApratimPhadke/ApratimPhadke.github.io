export const site = {
  name: 'Apratim Phadke',
  handle: 'apratim@pune',
  url: 'https://apratimphadke.github.io',
  headline: 'Electronics & embedded systems engineer — firmware, CAN motor control, and RTL design & verification.',
  // TODO: two sub-line options; option A is live, option B is in TODO.md. Pick one.
  subline:
    'I write firmware and Linux tooling for real robots (industrial humanoids, AMRs) and design and verify circuits from RTL to layout.',
  location: 'Pune, India',
  role: 'E&TC engineering student (VIIT, 2027)',
  stack: 'C, C++, Python, SystemVerilog · STM32, ESP32, CAN, Linux',
  education: 'B.Tech, Electronics & Telecommunication Engineering, Vishwakarma Institute of Information Technology (VIIT), Pune',
  grad: '2027',
  cgpa: '8.41',
  coursework: 'Digital Electronics, CMOS IC Design, Computer Networks, Power Electronics',
  leadership: 'General Manager, IEEE VIIT Student Branch',
  resumeVlsi: '/resume-vlsi.pdf',
  resumeEmbedded: '/resume-embedded.pdf',
  github: 'https://github.com/ApratimPhadke',
  linkedin: 'https://www.linkedin.com/in/apratimphadke/',
  // email is assembled in the browser from these parts (see src/scripts/site.ts)
  emailUser: 'apratimphadkeprime',
  emailDomain: 'gmail.com',
  // second (college) address, also assembled in the browser
  email2User: 'apratim.22310657',
  email2Domain: 'viit.ac.in',
  currently: [
    ['Open to', 'internships starting Dec 2026 – Feb 2027 · Pune preferred, also Bengaluru, Mumbai, Hyderabad'],
    ['Building', 'a QNX-guarded wearable rehab glove on Raspberry Pi 4'],
  ] as [string, string][],
  jobTitle: 'Electronics and Embedded Engineering Intern',
};

export const about = [
  "I'm an Electronics & Telecommunication Engineering student at VIIT Pune (graduating 2027) and General Manager of the IEEE VIIT Student Branch.",
  'I write firmware and Linux tooling for real robots, and I design and verify circuits from RTL to layout. At Vector Robotics I built electronics and firmware for humanoids, a motor-debugging CLI the company now uses as its standard, and the ros2_control plumbing for CAN motors.',
  'On the silicon side I work in Verilog, SystemVerilog and UVM, with Sky130, ngspice and KLayout. On the embedded side: register-level STM32F4, ESP32, CAN and Modbus RTU.',
  'Off the keyboard: calisthenics.',
];

export const trackLabels: Record<string, string> = {
  firmware: 'Firmware & RTOS',
  robotics: 'Robotics & Motor Control',
  linux: 'Embedded Linux',
  silicon: 'Silicon / VLSI',
  tools: 'Tools',
};

export const skills: { label: string; items: string; see?: string[] }[] = [
  { label: 'HDL & Verification', items: 'Verilog, SystemVerilog, UVM, cocotb, RTL simulation, waveform debugging', see: ['ronan', 'sar-adc-sky130'] },
  { label: 'EDA', items: 'Synopsys VCS, Aldec Riviera-PRO, Verilator, Cadence Virtuoso, KLayout, Sky130 PDK, ngspice, EDA Playground', see: ['sar-adc-sky130', 'lna-sky130', 'sram-6t'] },
  { label: 'Programming', items: 'C, C++, Python, ARM Assembly, MATLAB; Git, CMake, GDB, Linux' },
  { label: 'Architecture & Protocols', items: 'RISC-V (RV32IM), ARM Cortex-M, AMBA APB, CAN/SocketCAN, Modbus RTU, I2C, SPI, UART', see: ['ronan', 'kronos-rtos', 'humanoid-arm-electronics', 'duke390dash'] },
  { label: 'Embedded & Robotics', items: 'STM32 (register-level), ESP32, RTOS internals, ROS2/ros2_control, GStreamer, PlatformIO, KiCad, Qt, CODESYS, QNX', see: ['humanoid-arm-electronics', 'vrmts-ros2-control', 'kronos-rtos', 'reflex-qnx-glove'] },
];
