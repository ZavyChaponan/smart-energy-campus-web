---
layout: ../../layouts/DocsLayout.astro
title: Contratos de datos
description: Contratos de datos, evidencia y diagnóstico.
---

# Contratos de datos

Los contratos de datos son el centro de la plataforma. Todo input debe declarar identidad, origen, tiempo, secuencia, perfil, magnitud y calidad de forma verificable. El sistema no interpreta datos arbitrarios.

## Contratos principales

| Contrato | Función |
|---|---|
| Telemetría normalizada | Lecturas eléctricas, iluminación, health o estados. |
| Manifiesto de dispositivo | Dispositivo, perfil, zona, activo y gateway autorizado. |
| Decisión de ingesta | Accepted, rejected, quarantine, dead-letter. |
| Evento preliminar | Anomalía derivada de evidencia válida. |
| Incidente | Agrupación diagnóstica no causal. |
| Hipótesis | Interpretación compatible, no conclusión. |
| Prioridad | Puntaje y explicación de atención. |
| Estado de zona | Condición operativa estimada. |
| Reporte | Evidencia, límites, métricas y recomendaciones de verificación. |

## Decisiones de ingesta

| Estado | Significado |
|---|---|
| `ACCEPTED_CONTRACTUAL` | Dato válido con evidencia fuerte. |
| `ACCEPTED_LOW_CONFIDENCE` | Dato usable con baja confianza. |
| `QUARANTINED_QUALITY` | Calidad insuficiente para evidencia fuerte. |
| `QUARANTINED_TEMPORAL` | Problema de tiempo, reloj o secuencia. |
| `DEADLETTER_*` | Rechazo tipado; no puede alimentar diagnóstico. |

## Campos mínimos de una observación

```json
{
  "schema": "sec.telemetry.v1",
  "event_id": "evt-...",
  "device_id": "fiee-cell0-panel-01",
  "gateway_id": "gw-lab-a",
  "profile": "SEC_ELECTRICAL_SINGLE_PHASE_V1",
  "observed_at": "2026-06-22T12:00:00Z",
  "seq": 1024,
  "quality": "GOOD",
  "measurements": {
    "voltage_v": 220.4,
    "frequency_hz": 60.0
  }
}
```

## Reglas de evidencia

- Dead-letter no alimenta diagnóstico.
- Cuarentena puede aparecer como contexto débil, no como evidencia fuerte.
- Reporte humano aislado no crea causa.
- Health ausente degrada confianza.
- Duplicados no deben aceptarse dos veces.
- Secuencia regresiva o replay debe rechazarse o degradarse.

## Hipótesis permitidas

El sistema puede decir:

> Evento compatible con interrupción aguas arriba. Verificar tablero o alimentador asociado. No constituye causa raíz automática.

No debe decir:

> La subestación falló.

## Datos sintéticos

Los datos sintéticos usados para validación deben marcarse como:

```json
{
  "source_type": "synthetic",
  "not_field_evidence": true,
  "bypass_allowed": false,
  "contract_required": true
}
```

Los datos sintéticos nunca se mezclan con evidencia de campo.
