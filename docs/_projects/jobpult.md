---
title: Jobpult
area: software
status: Live
order: 1
home_order: 2
summary: A job search app for students and early-career job seekers in Finland. It shows whether each ad needs fluent Finnish, quoting the sentence from the ad.
short: A job search app for students in Finland that shows whether each ad needs fluent Finnish.
list_meta: Python, SQLite, JavaScript
kind: Own project
tools: Python standard library, SQLite, JavaScript, Ubuntu, Caddy
when: "2026"
links:
  - label: Jobpult (live)
    url: https://129-151-219-49.sslip.io/
  - label: Code on GitHub
    url: https://github.com/david-adegbola/jobdesk
---

## Problem

International students keep asking one question about Finnish job ads: can I apply without fluent Finnish?

## Data

Only feeds published for reuse: Valtiolle, Kuntarekry, Metsälehti and Metsähallitus. Every automatic request respects `robots.txt`, and job boards are never scraped.

## Method

- Each ad is tagged as Finnish required, an advantage or not needed, quoting the exact sentence from the ad.
- Search covers jobs, internships, summer jobs and thesis positions, in English and Finnish.
- Members rank ads against their CV and track applications. Sign-in is by emailed one-time link.

## Results

Live, with a full English and Finnish interface, server-rendered job pages and a privacy page generated from the server's own settings.
