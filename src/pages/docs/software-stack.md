---
layout: ../../layouts/DocsLayout.astro
title: Stack de software
description: Stack FOSS y herramientas externas compatibles.
---

# Stack de software

El stack se divide entre núcleo del sistema y herramientas externas. El núcleo privilegia Go/AOT, bajo consumo y determinismo. Las herramientas externas implementan puertos del ecosistema y pueden ser sustituidas si mantienen contratos y pasan conformidad.

## Núcleo

| Componente | Función |
|---|---|
| `sec-gatewayd` | Edge gateway, health y store-and-forward. |
| `sec-ingestd` | Ingesta, decisiones, idempotencia y cuarentena. |
| `sec-diagnosed` | Diagnóstico asistido no causal. |
| `sec-apid` | API, dashboard, SSE y métricas. |
| `sec-reportd` | Reportes reproducibles. |
| `sec-exportd` | Exportaciones JSONL/CSV. |
| `sec-opsctl` | Operación, validación, campañas y checks. |

## Defaults externos

| Categoría | Default | Motivo |
|---|---|---|
| Broker | Mosquitto | MQTT real con auth y ACL. |
| Core store | PostgreSQL/PostGIS | Persistencia transaccional y geoespacial. |
| Edge store | SQLite | Buffer embebido y transaccional. |
| Métricas | Prometheus | Scrape y alert rules. |
| Paneles | Grafana OSS | Visualización de observabilidad. |
| Runtime | Podman | Contenedores reproducibles. |
| Host supervisor | systemd | Hardening bare-metal cuando aplica. |

## Perfiles runtime

| Perfil | Uso |
|---|---|
| Bare-metal local | Servidor Linux físico. |
| VM local | Laboratorio en workstation. |
| VM servidor | Virtualización institucional. |
| Cloud VM | Backend remoto restringido. |
| Híbrido | Gateway local y backend remoto. |
| Offline local-only | Red aislada sin Internet. |

## Observabilidad

Prometheus debe scrapear endpoints HTTP de servicios. No debe scrapear directamente PostgreSQL en el puerto SQL. Si se requieren métricas de base de datos, se agrega un exporter dedicado.

## Secrets

Los secretos deben inyectarse por archivo o entorno controlado según perfil. Nunca deben quedar hardcodeados en código, documentación pública o compose definitivo.

## No mocks en piloto

En el perfil piloto, `sec-mqttd` y JSONL core quedan fuera del camino principal. Pueden existir para smoke/unit tests, pero no como backend operativo.
