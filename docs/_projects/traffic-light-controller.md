---
title: Traffic light controller
area: hardware
status: Complete
order: 2
home_order: 4
summary: Traffic lights with a pedestrian crossing on an ATmega328P (Arduino Uno). The crossing button is caught at any point in the cycle, because the program never blocks while it waits.
short: Traffic lights with a pedestrian crossing on an ATmega328P, simulated in Wokwi.
list_meta: Self-study, simulated in Wokwi. C++, PlatformIO
kind: Self-study, week 1 of an embedded systems roadmap
tools: C++, PlatformIO, ATmega328P (Arduino Uno), Wokwi simulator
when: "2026"
links:
  - label: Code on GitHub
    url: https://github.com/david-adegbola/traffic-light-controller
  - label: Run it in Wokwi
    url: https://wokwi.com/projects/460091339583365121
---

## Problem

Cycle traffic lights and still catch a pedestrian button press at any moment, not only between phases.

## Method

- Green, yellow and red cycle on their own. A press triggers a crossing: red for cars and a walk light for 3 seconds.
- The button uses the chip's internal pull-up, and only the change from released to pressed counts, so one press is one event.
- Instead of `delay()`, which freezes the program, the waits check the button every 10 ms.

## Results

Runs in the Wokwi simulator: the crossing starts whenever the button is pressed, and each phase is printed to the serial monitor.

## What I'd do next

Run it on a physical board, then use the same non-blocking loop for reading sensors.
