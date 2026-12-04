# TODO

Placeholders live as `# TODO` / `# CONFIRM` comments in the frontmatter of the content files (never rendered on the page) and are listed here.

## Needs a file from you
- [x] Both resumes are in `public/` with the phone number redacted from copies of your originals. If you replace either PDF, redact the phone number first.
- [ ] Coursework differs: the site lists "Digital Electronics, CMOS IC Design, Computer Networks, Power Electronics"; the VLSI/DV resume lists "Digital Design with Verilog and FPGA, CMOS IC Design". Pick one.
- [ ] Resume (Embedded) is live. Its ifm line says "ifm electronic ... Jul 2025 – May 2026" while the site says "ifm ecomatic gmbh ... completed Jun 2026". Decide which is right and make them match.
- [ ] Project photos/screenshots into `assets/raw/<project-slug>/` (they replace the diagram on the card automatically). Humanoid photos are in `assets/raw/humanoid-arm-electronics/` (black bars cropped, a framed wall portrait blurred).

## Pick one
- [ ] **Hero sub-line.** Option A is live in `src/data/site.ts`:
  - A: "I write firmware and Linux tooling for real robots (industrial humanoids, AMRs) and design and verify circuits from RTL to layout."
  - B: "I ship firmware and Linux tooling for humanoids and AMRs, and I take small analog and digital designs from RTL through routing and DRC/LVS on Sky130."

## CONFIRM (facts I could not verify)
- [ ] Vector permission: you supplied 3 robot photos and asked for them on the site, so they are live (humanoid project page + card). Customer names and the media-appearance item in brief section 3 stay off the site. Confirm Vector is fine with the photos, and that the finished white humanoid (03) is OK to show and is the robot you mean (I did not label it domestic or industrial).
- [ ] RONAN: which benchmark the 99.89% was measured on.
- [ ] KRONOS: exact TI LaunchPad board (site says "a TI LaunchPad"); how the new "EDF scheduling" feature relates to KRONOS-W (both are listed).
- [ ] SAR ADC: was the layout DRC/LVS clean? (site only says routing with DRC/LVS was done in Cadence Virtuoso).
- [ ] Humanoid diagram: how the Axon SBC connects to the ESP32/STM32 layer (drawn unlabelled).
- [ ] Status wording I chose: mos6502 "Working, test suites passing"; KRONOS "Running on STM32F407"; LNA "Simulated (ngspice)"; humanoid "Built for the industrial humanoid at Vector Robotics".
- [ ] Project categories (filter chips) are my assignment; seven-segment PCB and microgrid inverter have none.

## From the GitHub import (check these)
- [ ] **Industrial_arm** is a public repo holding Vector Robotics arm code ("Vector Robotics Arm - ESP32 + Laptop Control Package"). I did not link or use it. You said company code stays private: confirm Vector is OK with it being public, or make it private.
- [ ] KRONOS README says it was developed and debugged in the **IAR simulator**. I corrected the page (it no longer says it ran on the STM32F407 board). Confirm whether it has run on hardware.
- [ ] Reflex repo is public and now linked (you earlier asked to hide it "for now"). Tell me if you want it hidden again.
- [ ] Qt/C++ tools page says "Qt/C++"; MCU Visualizer is a C++ core with a PyQt6 GUI. Reword the Qt page if needed; the Verilog circuit visualizer repo was not found on your profile.
- [ ] Not imported: neural-riscv-project (RONAN predecessor with different numbers: 98.5% accuracy, 0.990 IPC), many small Verilog practice repos, web/ML apps (TeamLoom, Email-Autoresponder, energy/food forecasting, MyBloggie, SatyaCheck, HopeHelp), LED_Driver_Optimized, STM_Practice_Src_Codes. Say which you want.

## TODO (content I do not have)
- [ ] **SAR ADC UVM:** list the actual UVM components (sequencer, driver, monitor, scoreboard, coverage, ...). I will then draw the testbench as an SVG.
- [ ] Repo URLs still missing: SAR ADC, LNA, SRAM, RONAN, Universal Emulator, Qt tools (Verilog visualizer). Linked from your GitHub: mos6502, KRONOS, Reflex, duke390dash, QNX IPC bench, APB SoC, STM32 bootloader, MCU Visualizer, 8-bit CPU.
- [ ] KRONOS measured context-switch time.
- [ ] "What I'd do next" for each flagship (not written, no data given).
- [ ] SAR ADC / SRAM results (INL/DNL, ENOB, area, SNM...) if you have them.
- [ ] QNX IPC bench: the repo README says medians are "in the ~1 µs range" but its table and plot show ~1000 µs. I used the table/plot (µs). Confirm the unit and which target (QEMU or hardware).
- [ ] Teleop harness: MCU/IMU parts, how it talks to the robot, a block diagram.
- [ ] Details for Universal Emulator, Qt tools, 7-segment PCB, microgrid inverter.
- [ ] FREEMIND (AI/ML advisory) and Paragon Technologies: left out until you say whether and what to include.
- [ ] Reflex deadline date is deliberately not shown.

## Number sources (every number on the site)
Source key: **B3** = brief section 3 (experience), **B4** = brief section 4 (projects), **B2** = brief section 2 (profile), **A** = your answers.

| Number as shown | Where | Source |
|---|---|---|
| expected 2027 | home, about | resume (update message s1) |
| CGPA 8.41/10 | home | resume (s1) |
| Jun 2026 – Dec 2026, `[2026-06]` | experience (Vector) | resume (s2) |
| Completed Jun 2026, `[2026-06]` | experience (ifm) | resume (s2) |
| Dec 2026 – Feb 2027 | Currently strip | A12 |
| 4 humanoids (3 domestic, 1 industrial) | experience | resume (s2) |
| 3 field deployments | experience | resume (s2) |
| "one quarter" teleop harness cost | experience | resume (s2: 1/4) |
| RS02, RS04, 2x RS04 shoulders | humanoid, VRMTS, experience | B4.1, resume (s2) |
| 48 -> 12 V, 12 V rail | humanoid page | B4.1 |
| CJMCU-2551 | humanoid, duke390dash | B4.1, B4.5 |
| ST3215, ELD2-RS7010 | VRMTS, experience | B3, resume (s2) |
| CR1204 (ecomatDisplay), aarch64, dual-camera | experience (ifm) | resume (s2) |
| 87/87 unit tests | mos6502 | resume (s3), B4.2 |
| 18/18 mutants (0 survived, 0 invalid) | mos6502 | resume (s3), mutation screenshot |
| 96,241,367 cycles | mos6502 | B4.2, terminal screenshots you supplied |
| 424.1 MHz, best of 5, 200,000,000 cycles | mos6502 | terminal screenshot you supplied (bench_cpu) |
| 6502 (chip), Klaus Dormann, Bruce Clark | mos6502 | B4.2, resume (s3) |
| RV32IM, quad-core (4), 99.89%, six (6) configurations | RONAN | resume (s3); 99.89% benchmark CONFIRM |
| STM32F407, Cortex-M4 | KRONOS | B4.3 |
| KTM Duke 390, 4-wire connector, Bosch 9MB | duke390dash | B4.5 |
| 8-bit SAR ADC, Sky130 (130) | SAR ADC | B4.6 |
| 2.4 GHz, S11 < −12 dB, 15 dB gain, NF < 2.2 dB | LNA | B4.6, A9 |
| 6T | SRAM | B4.6 |
| RV32IM, ARM Cortex-M, AMBA APB, I2C, SPI, UART, STM32, CAN | skills | resume (s4) |
| Raspberry Pi 4 | Reflex, Currently strip | B4, A12 |
| QNX Global Hackathon 2026 | Reflex | B4, A11 |
| 1,000,000 baud; bus scan IDs 0-20 (not shown in text); 3400 steps/s; 360.879 deg, 360.791 deg; ID 1 | VRMTS page | VRMTS terminal screenshots you supplied |
| #1 to #7 on flagship cards | home | display order only |
| FIG. 1, photo N | project pages | numbering only |
| 22310657 (inside the college email address) | contact, built in the browser | your message (college email) |
| 0x08004000, STM32F411CEU6, PA0, CRC32 | STM32 bootloader page | repo README (STM32_Bootloader_Application_Project) |
| APB v3, 9600 baud, 100 MHz, 5.12% LUT, Nexys-4 | APB SoC page | repo README and repo description (APB-BUS-) |
| 10,000 iterations, 200 warm-up; 996.7 / 1513.0 / 13,608.3 µs; 1098.5 / 1635.7 / 14,006.3 µs; 3–5x; 4-stage; QNX 8 | QNX IPC page | repos qnx_ipx_bench and QNX-Automotive-ADAS-IPC-Latency-Analyze |
| 99.7% coverage, GCC 13, Clang 22 | mos6502 | repo README |
| IAR 9.70.4 | KRONOS | repo README, screenshot title bar |
| over a hundred interventions, 0 balls lost | Reflex | repo README, dashboard screenshot |
| 8-bit, 256 bytes | 8-bit CPU page | repo README |
| 404 | 404 page | HTTP status |
