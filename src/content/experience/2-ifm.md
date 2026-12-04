---
org: ifm ecomatic gmbh
short: ifm-ecomatic
role: 'Industry project: Benchmarking of Cameras on ifm ecomatDisplay CR1204'
location: Essen, Germany (remote)
stamp: 2026-06
dates: Completed Jun 2026
order: 2
---
### Embedded Linux Validation
- Built a benchmarking setup for dual-camera RTSP streaming on the aarch64 CR1204, with real-time CPU, memory and network telemetry.

### Root-Cause Debugging
- Optimised decoding with multithreaded GStreamer pipelines and direct framebuffer rendering.
- Traced a framebuffer stride fault and an ARP conflict that were causing network drops.

Also programmed the CR1204 HMI in CODESYS.
