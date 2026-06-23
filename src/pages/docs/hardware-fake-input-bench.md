---
layout: ../../layouts/DocsLayout.astro
title: Bancada fake-input
description: Bancada de laboratorio para IO externo y microcontroladores.
---

# Bancada fake-input

La bancada fake-input permite usar microcontroladores, switches, entradas analógicas, serial, Wi-Fi y adapters externos para generar entradas físicas falsas. No se conecta a instalaciones FIEE ni mide red eléctrica real.

## Propósito

Validar que hardware barato, imperfecto y externo puede producir IO homologable o ser rechazado correctamente. La bancada reduce riesgos antes de cualquier piloto físico.

## Hardware de laboratorio

| Elemento | Uso |
|---|---|
| ESP32 | Publicación MQTT o HTTP edge. |
| Arduino/RP2040 | Serial/GPIO/ADC hacia adapter externo. |
| Switches | Estados discretos. |
| Potenciómetros | Rangos analógicos fake. |
| MUX/DEMUX | Selección de señales. |
| Sensores no homologados | Verificar rechazo o normalización externa. |

## Firmware de referencia

La línea ESP32 usa ESP-IDF y C a medida. La línea Arduino usa `.c/.h` reutilizables desde un `.ino` mínimo. El framework Arduino solo inicializa pines y serial; la lógica de frame queda en C.

## Rutas

```text
ESP32 -> MQTT -> Mosquitto -> sec-ingestd
ESP32 -> HTTP -> sec-gatewayd -> SQLite -> Mosquitto -> sec-ingestd
Arduino/RP2040 -> Serial -> adapter externo -> MQTT/edge/file
```

## Prohibiciones

- No medir 220 V real.
- No conectar a tableros.
- No usar relés con cargas reales.
- No declarar hardware de laboratorio como field-ready.
- No usar datos de bancada como evidencia de campo.
- No crear excepciones de contrato.

## Homologación de IO

| Prueba | Resultado esperado |
|---|---|
| Payload válido | Accepted contractual. |
| Device ID desconocido | Rejected. |
| Perfil incorrecto | Rejected profile. |
| Reloj errado | Quarantine temporal. |
| Sensor silencioso | GRAY. |
| Duplicado | No doble aceptación. |
| Topic de control | Falla crítica. |

## Adapter serial

El adapter serial lee frames simples, normaliza a SEC JSON y emite por la ruta configurada. Si no puede normalizar, debe fallar o generar un payload inválido solo si la campaña lo pide.
