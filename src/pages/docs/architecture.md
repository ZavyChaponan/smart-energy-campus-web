---
layout: ../../layouts/DocsLayout.astro
title: Arquitectura del sistema
description: Arquitectura final de Smart Energy Campus.
---

# Arquitectura del sistema

La arquitectura separa el mundo físico, el edge, el transporte, el core, el diagnóstico, la operación y las herramientas pre-físicas. La separación evita que hardware, simuladores o herramientas de despliegue redefinan los contratos fundacionales.

## Vista general

```text
[nodos homologados]
      |
      v
[gateway edge + SQLite]
      |
      v
[Mosquitto MQTT]
      |
      v
[sec-ingestd]
      |
      v
[PostgreSQL + PostGIS]
      |
      +--> [sec-diagnosed]
      +--> [sec-apid / dashboard / SSE]
      +--> [sec-reportd / sec-exportd]
      |
      v
[Prometheus + Grafana]
```

## Capas

| Capa | Responsabilidad |
|---|---|
| Física | Medir o emular señales y emitir datos normalizados. |
| Edge | Buffer, health, store-and-forward, adaptación de transporte. |
| Broker | Transporte MQTT autenticado y segmentado por topics. |
| Ingesta | Validar contratos, idempotencia, cuarentena y dead-letter. |
| Store core | Persistencia transaccional, geoespacial y auditable. |
| Diagnóstico | Incidentes, hipótesis no causales, prioridad y estados. |
| Operación | API, dashboard, SSE, reportes y exportaciones. |
| Observabilidad | Métricas, logs operativos y paneles. |
| Pre-físico | Datos sintéticos, fake-inputs, emulación de red y campañas. |

## Invariantes

1. El sistema no actúa físicamente.
2. Un dato inválido no se convierte en evidencia fuerte.
3. Ausencia de datos no significa normalidad.
4. La prioridad debe poder explicarse.
5. Todo incidente conserva evidencia y límites.
6. El hardware debe adaptarse al contrato.
7. Los simuladores externos no tienen privilegios especiales.

## Estados de zona

| Estado | Significado |
|---|---|
| `GREEN` | Evidencia reciente suficiente sin anomalía relevante. |
| `YELLOW` | Evidencia parcial, evento candidato o severidad moderada. |
| `RED` | Incidente activo severo con evidencia fuerte. |
| `GRAY` | Evidencia insuficiente, sensor/gateway silencioso o datos dudosos. |
| `BLUE` | Mantenimiento, smoke, prueba o estado manual. |

## Flujo de diagnóstico

```text
eventos preliminares + telemetría aceptada + health + reportes manuales
  -> clasificación de evidencia
  -> correlación temporal y espacial
  -> creación o actualización de incidente
  -> hipótesis compatible no causal
  -> prioridad explicable
  -> estado por zona
  -> reporte y auditoría
```

## Herramientas externas

Las herramientas externas implementan puertos arquitectónicos. No sustituyen contratos:

| Puerto | Default |
|---|---|
| Broker MQTT | Mosquitto |
| Core store | PostgreSQL/PostGIS |
| Edge store | SQLite |
| Métricas | Prometheus |
| Observabilidad visual | Grafana |
| Runtime local | Podman |
| Supervisor host | systemd cuando aplique |
| Generador sintético | `sec-input-twind` |
