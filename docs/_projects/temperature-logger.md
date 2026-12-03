---
title: Temperature logger on a Raspberry Pi
area: hardware
status: Complete
order: 1
home_order: 3
summary: A VAMK course project, built with help from an AI coding agent. A C program on a Raspberry Pi reads a temperature sensor every two seconds and logs it to CSV.
short: VAMK course project, built with help from an AI coding agent. Logs a temperature sensor to CSV.
list_meta: C, Linux, Raspberry Pi
kind: Course project, IT studies at VAMK, built with help from an AI coding agent
tools: C, Linux, Raspberry Pi 3, DS18B20, AI coding agent
when: Nov 2025
links:
  - label: Code on GitHub
    url: https://github.com/david-adegbola/temp-sensor
  - label: The log file (CSV)
    url: https://github.com/david-adegbola/temp-sensor/blob/main/temperature_log.csv
---

## Problem

A course project in my IT studies at VAMK: read a physical temperature sensor from a C program and keep a timestamped log of it. I built it with help from an AI coding agent.

## Data

Readings from a DS18B20 one-wire sensor on a Raspberry Pi 3, saved as a CSV file in the repo.

## Method

- The program finds the sensor under `/sys/bus/w1/devices`, checks each reading's CRC and converts it to °C and °F.
- A sensor thread and a logger thread pass readings through a 100-entry ring buffer.
- On Ctrl+C or a stop signal, the logger writes what's left before the program exits.

## Results

A real log: 51 readings taken on 4–5 November 2025, between 31.1 and 32.4 °C.

## What I'd do next

Take the same approach outdoors: a field sensor node that logs environmental data at a forest site and shows it on a map (planned).
