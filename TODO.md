# TODO

Placeholders live as `# TODO` / `# CONFIRM` comments in the frontmatter of the content files (never rendered on the page) and are listed here.

## Needs a file from you
- [ ] `public/resume.pdf` is a one-line placeholder. Replace it with your resume.
- [ ] `assets/raw/profile/headshot.jpg` headshot (until then a framed "AP" monogram shows; also used on the home OG image).
- [ ] Project photos/screenshots into `assets/raw/<project-slug>/` (they replace the diagram on the card automatically). No Vector robot photos until permission is confirmed.

## Pick one
- [ ] **Hero sub-line.** Option A is live in `src/data/site.ts`:
  - A: "I write firmware and Linux tooling for real robots (industrial humanoids, AMRs) and design and verify circuits from RTL to layout."
  - B: "I ship firmware and Linux tooling for humanoids and AMRs, and I take small analog and digital designs from RTL through routing and DRC/LVS on Sky130."

## CONFIRM (facts I could not verify)
- [ ] Vector Robotics end date/duration shown on the certificate (site shows Jun 2026 – Dec 2026).
- [ ] Vector permission for robot photos, customer names and the media-appearance item in brief section 3 (all kept off the site).
- [ ] CGPA 8.41 exact value.
- [ ] KRONOS: exact TI LaunchPad board (site says "a TI LaunchPad").
- [ ] RONAN: which benchmark the 99.89% was measured on.
- [ ] SAR ADC: did the layout come out DRC/LVS clean? (site only says the flow ran through routing and DRC/LVS).
- [ ] Humanoid diagram: how the Axon SBC connects to the ESP32/STM32 layer (the link is drawn unlabelled).
- [ ] Status wording I chose: mos6502 "Working, test suites passing"; KRONOS "Running on STM32F407"; SAR ADC "Flow run through routing and DRC/LVS"; LNA "Simulated (ngspice)"; humanoid "Built for the industrial humanoid at Vector Robotics".
- [ ] Project categories (filter chips) are my assignment; seven-segment PCB and microgrid inverter have none.

## TODO (content I do not have)
- [ ] Repo URLs: mos6502, KRONOS, SAR ADC, LNA, SRAM, RONAN, Universal Emulator, Qt tools. Add `repo:` in the project frontmatter and the link appears. Reflex repo (`https://github.com/ApratimPhadke/Reflex`) stays hidden for now; add it when public.
- [ ] ifm electronic dates.
- [ ] KRONOS measured context-switch time.
- [ ] "What I'd do next" for each flagship (not written, no data given).
- [ ] SAR ADC / SRAM results (INL/DNL, ENOB, area, SNM...) if you have them.
- [ ] QNX IPC latency benchmark: what was measured, board, results.
- [ ] Details for Universal Emulator, Qt tools, 7-segment PCB, microgrid inverter.
- [ ] FREEMIND (AI/ML advisory) and Paragon Technologies: left out until you say whether and what to include.
- [ ] Reflex deadline date is deliberately not shown.

## Number sources (every number on the site)
Source key: **B3** = brief section 3 (experience), **B4** = brief section 4 (projects), **B2** = brief section 2 (profile), **A** = your answers.

| Number as shown | Where | Source |
|---|---|---|
| 2027 (graduation) | home, about | B2 |
| 8.41 (CGPA) | home | B2, A7 (CONFIRM) |
| Jun 2026 – Dec 2026, `[2026-06]` | experience | B3, A6 (CONFIRM) |
| Dec 2026 – Feb 2027 | Currently strip | A12 |
| 4 humanoids (3 domestic, 1 industrial) | experience | B3 |
| 3 customer deployments | experience | B3 |
| "one quarter" cost reduction | experience | B3 |
| RS04, RS02 (2x RS04 shoulders) | humanoid page, experience | B4.1, B3 |
| 48 -> 12 V, 12 V rail | humanoid page | B4.1 |
| CJMCU-2551 | humanoid, duke390dash | B4.1, B4.5 |
| ST3215, ELD2-RS7010, CR1204 | VRMTS page, experience | B3 |
| 87/87 ctest | mos6502 | B4.2 |
| 96,241,367 cycles | mos6502 | B4.2 |
| 18/18 mutants | mos6502 | B4.2 |
| ~424 MHz | mos6502 | B4.2 |
| 6502 (chip name), Klaus Dormann, Bruce Clark | mos6502 | B4.2 |
| STM32F407, Cortex-M4 | KRONOS | B4.3 |
| KTM Duke 390, 4-wire connector, Bosch 9MB | duke390dash | B4.5 |
| 8-bit SAR ADC, Sky130 (130) | SAR ADC | B4.6 |
| 2.4 GHz, S11 < −12 dB, 15 dB gain, NF < 2.2 dB | LNA | B4.6, A9 |
| 6T | SRAM | B4.6 |
| RV32IM, quad-core, 99.89% | RONAN | B4 secondary |
| Raspberry Pi 4 | Reflex, Currently strip | B4 secondary, A12 |
| QNX Global Hackathon 2026 | Reflex | B4 secondary, A11 |
| #1 to #6 on flagship cards | home | display order only (B4 order) |
| FIG. 1, photo N | project pages | numbering only |
| 404 | 404 page | HTTP status |
| aarch64 | experience (ifm) | B3 |
