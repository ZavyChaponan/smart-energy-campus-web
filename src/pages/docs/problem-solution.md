---
layout: ../../layouts/DocsLayout.astro
title: Problema y solución
description: Fundamentación del problema y solución propuesta.
---

# Problema y solución

Las instalaciones universitarias con laboratorios, aulas, equipos sensibles e iluminación crítica pueden enfrentar cortes, retornos anómalos, caídas de tensión, sensores silenciosos o fallas de iluminación sin una capa sistemática que consolide evidencia operacional. En esos escenarios, la respuesta suele depender de observación manual, reportes dispersos y revisión posterior.

Smart Energy Campus propone una capa de diagnóstico eléctrico institucional. No reemplaza al personal técnico; reduce incertidumbre y ordena la atención.

## Problema operativo

| Dolor | Consecuencia |
|---|---|
| Cortes o caídas de tensión no contextualizadas | Diagnóstico tardío o incompleto. |
| Reportes humanos dispersos | Baja trazabilidad y repetición de tareas. |
| Ausencia de health de nodos/gateways | Normalidad falsa cuando no hay datos. |
| Falta de localización probable | Mayor tiempo de revisión física. |
| Sin histórico consolidado | Decisiones de mantenimiento o respaldo sin evidencia suficiente. |
| Herramientas pesadas o cerradas | Mayor costo y menor adaptabilidad académica. |

## Solución propuesta

La plataforma introduce una cadena de evidencia:

```text
observación física homologada
  -> normalización de datos
  -> ingesta contractual
  -> persistencia trazable
  -> diagnóstico asistido
  -> prioridad explicable
  -> reporte técnico
```

El valor central no es automatizar la red eléctrica. Es permitir que técnicos e ingenieros vean antes y mejor.

## Lo que el sistema hace

- Detecta anomalías compatibles con eventos eléctricos u operativos.
- Registra cada decisión de ingesta y cada evidencia asociada.
- Localiza probablemente por zona, activo, dispositivo y gateway.
- Prioriza incidentes por reglas explicables.
- Reporta evidencia, limitaciones y verificaciones recomendadas.
- Muestra estados `GREEN`, `YELLOW`, `RED`, `GRAY` y `BLUE` con semántica clara.

## Lo que el sistema no hace

- No abre ni cierra circuitos.
- No activa UPS, ATS, generadores ni cargas.
- No declara causa raíz automática.
- No sustituye mantenimiento eléctrico.
- No convierte métricas internas en mediciones regulatorias oficiales.
- No adapta su contrato a hardware improvisado.

## Resultado institucional

La propuesta permite construir evidencia para operación y decisiones futuras: mantenimiento preventivo, sectorización, sensores adicionales, estabilización, UPS, respaldo eléctrico o mejoras de iluminación. Esas decisiones siguen requiriendo análisis técnico, administrativo y normativo.
