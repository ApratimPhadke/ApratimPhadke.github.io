---
org: Vector Robotics (VCTR Labs Pvt. Ltd.)
short: vector-robotics
role: Electronics and Embedded Engineering Intern
location: Pune, India (hybrid)
stamp: 2026-06
dates: Jun 2026 – Dec 2026
# CONFIRM: Vector permission before adding robot photos, customer names or the media-appearance item (brief section 3).
kpis:
  - value: "4"
    label: "humanoids assembled and deployed (3 domestic, 1 industrial)"
  - value: "3"
    label: "customer field deployments"
  - value: "1/4"
    label: "teleop harness production cost"
photos: ["humanoid-arm-electronics", "teleop-harness"]
order: 1
---
<div class="grps">

<div class="grp">

### System Integration
- Designed the industrial humanoid's electronics and firmware, adding a microcontroller layer between the Linux host and the CAN actuators to contain back-EMF faults.
- RobStride RS04 shoulders and RS02 joints on CAN, with a whole-robot fault reaction: on any motor fault every arm stops, returns home slowly together, then holds until an operator clears it.

</div>

<div class="grp">

### Debug Tooling
- **VRMTS**, a Linux motor-control CLI that is now the company-standard bring-up and debugging tool.
- A SocketCAN C++ driver and a ros2_control plugin (`vrmts_hardware`) for RobStride RS02/RS04 (also Feetech ST3215).
- A Modbus RTU Linux CLI for the Leadshine ELD2-RS7010 servo drive (multiple operating modes, no extra MCU).

</div>

<div class="grp">

### Hardware Delivery
- Assembled and deployed 4 humanoids (3 domestic, 1 industrial) with their safety-critical circuits and DC-DC converters (humanoids, AGVs, AMRs); worked with customers across 3 field deployments.
- Designed and deployed an IMU-based Robotic Teleop Harness to a customer and cut its production cost to one quarter.

</div>

</div>
