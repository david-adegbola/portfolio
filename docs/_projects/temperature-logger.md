---
title: Temperature logger on a Raspberry Pi
area: hardware
status: Complete
order: 1
home_order: 3
summary: Reads a physical sensor from C on Linux and logs every reading with a timestamp. Built and run on a desk; the planned field sensor node takes it outdoors.
short: Reads a physical sensor from C on Linux and logs every reading with a timestamp.
list_meta: C, Linux, Raspberry Pi
kind: Study project, IT studies at VAMK, built with help from an AI coding agent
tools: C, Linux, Raspberry Pi 3, DS18B20
when: "2025"
links:
  - label: Code on GitHub
    url: https://github.com/david-adegbola/temp-sensor
  - label: The log file (CSV)
    url: https://github.com/david-adegbola/temp-sensor/blob/main/temperature_log.csv
---

## Problem

Read a physical temperature sensor from a C program and keep a timestamped log of it.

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
