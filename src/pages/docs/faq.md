---
layout: ../../layouts/DocsLayout.astro
title: Preguntas frecuentes
description: Preguntas frecuentes sobre Smart Energy Campus.
---

# Preguntas frecuentes

## ¿Es un SCADA?

No. El sistema no controla infraestructura eléctrica. Observa, registra, diagnostica de forma asistida, prioriza y reporta.

## ¿Puede activar un UPS o grupo electrógeno?

No. Puede generar evidencia para evaluar decisiones futuras de respaldo eléctrico, pero no actúa sobre equipos.

## ¿Determina causa raíz?

No. Genera hipótesis compatibles con evidencia. La causa raíz requiere verificación técnica humana.

## ¿Por qué usar MQTT?

Porque es un transporte publish/subscribe ligero y adecuado para IoT, gateways y nodos con recursos limitados.

## ¿Por qué PostgreSQL/PostGIS?

Porque el core necesita persistencia transaccional, auditoría y localización por zonas/activos. PostGIS aporta modelo geoespacial.

## ¿Por qué SQLite en el edge?

Porque permite buffer local transaccional y store-and-forward sin operar un servidor adicional en el gateway.

## ¿Los datos sintéticos son evidencia?

No. Son herramientas de validación. Deben marcarse como `not_field_evidence=true`.

## ¿Se puede cambiar el hardware?

Sí, siempre que el hardware emita los contratos del sistema. El software no se adapta a hardware que incumple perfiles.

## ¿Qué debe existir antes de instalar en FIEE?

Gobernanza, responsables, diseño físico seguro, backend real estable, simulación exhaustiva, bancada fake-input y gate pre-físico aprobado.
