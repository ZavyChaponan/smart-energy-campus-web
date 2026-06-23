---
layout: ../../layouts/DocsLayout.astro
title: Gemelo de entradas sintéticas
description: Synthetic input twin y fuente autónoma de eventos.
---

# Gemelo de entradas sintéticas

El Synthetic Input Twin es una herramienta externa que genera entradas para probar el sistema antes de campo. No es un gemelo digital completo de la facultad ni del sistema; modela flujos de entrada, anomalías, reportes, silencios, errores y condiciones operativas.

## Propósito

Reducir sorpresas antes de un piloto físico. El motor produce datasets, ground truth, replay plans y campañas autocontenidas. El sistema receptor procesa esas entradas por las mismas fronteras que usaría un gateway real.

## Motor `sec-input-twind`

| Modo | Función |
|---|---|
| `generate` | Crear dataset sintético desde un escenario. |
| `validate` | Validar estructura y contrato del dataset. |
| `replay` | Emitir por dry-run, MQTT, edge HTTP o manual. |
| `evaluate` | Comparar resultados contra ground truth. |
| `regulate` | Ajustar parámetros según brechas. |
| `autocampaign` | Ejecutar ciclos generate→replay→evaluate→regulate. |

## Tipos de campaña

| Campaña | Objetivo |
|---|---|
| Normal week | Línea base sintética. |
| Outage return swell | Corte y retorno anómalo. |
| Lighting schedule | Iluminación baja por horarios. |
| Gateway unstable | Buffer y reconexión. |
| Clock drift | Cuarentena temporal. |
| False-positive pressure | Evitar P1 falso. |
| Gray-state campaign | Ausencia de evidencia. |
| Adversarial contract drift | Rechazo de payloads malformados. |

## Estructura de dataset

```text
synthetic/datasets/<dataset_id>/
  dataset_profile.json
  source_manifest.json
  generation_policy.json
  events.jsonl
  ground_truth.json
  fidelity_report.json
  provenance.json
  README.md
```

## Reglas

- `not_field_evidence=true` siempre.
- No escribir directo en PostgreSQL.
- No crear bypass de ingesta.
- No cambiar manifiestos para que el dataset pase.
- No mezclar datos sintéticos con evidencia real.
- No generar topics de control.

## Valor para el piloto

El motor permite cubrir escenarios que no conviene esperar en campo: cortes, duplicados, pérdida de red, sensor silencioso, reloj errado, reportes humanos ruidosos, contradicciones y presión de falsos positivos. Esto mejora la confianza antes de instalar hardware real.
