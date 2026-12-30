---
title: "I2C vs SPI vs UART"
slug: "i2c-vs-spi-vs-uart"
summary: "Choose the right serial communication bus for Arduino, ESP32, sensors, and displays."
topic: "Robotics & Embedded"
options: ["I2C", "SPI", "UART"]
rows:
  - criterion: "Wires Needed"
    values: ["2 (SDA, SCL)", "4+ (MOSI, MISO, SCK, CS)", "2 (TX, RX)"]
  - criterion: "Typical Speed"
    values: ["100 kHz – 400 kHz", "1 MHz – 50+ MHz", "9,600 – 921,600 bps"]
  - criterion: "Devices Per Bus"
    values: ["Many (via 7-bit address)", "Many (1 CS pin each)", "Usually 1-to-1"]
  - criterion: "Best For"
    values: ["IMUs, OLEDs, temp sensors", "SD cards, fast TFT displays", "GPS, Bluetooth, debug logs"]
verdict: "Use I2C when pins are tight and sensors are slow. Use SPI when you need high speed (SD cards, screens). Use UART for simple point-to-point links and serial debugging."
tags: ["robotics", "arduino", "esp32", "embedded"]
publishDate: 2026-12-26
isFeatured: true
isDraft: false
---

## Quick Memory Trick

- **UART:** Two friends talking directly on walkie-talkies (TX ↔ RX).
- **I2C:** A tidy classroom where everyone shares two wires and raises their hand by address.
- **SPI:** An express highway—more wires, way faster speed.
