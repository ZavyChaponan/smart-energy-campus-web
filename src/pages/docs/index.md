---
layout: ../../layouts/DocsLayout.astro
title: Visión general
description: Documentación principal de Smart Energy Campus.
---

# Visión general

Smart Energy Campus es una plataforma abierta para **detectar, registrar, localizar probablemente y priorizar eventos eléctricos** en instalaciones universitarias. Su finalidad es mejorar la respuesta operativa de técnicos e ingenieros mediante evidencia, métricas, reportes y trazabilidad.

El sistema no actúa sobre la infraestructura eléctrica. No controla cargas, no conmuta circuitos, no activa respaldo eléctrico y no determina causa raíz automática. Su salida es diagnóstica y asistencial: muestra eventos compatibles, evidencia disponible, estado estimado, prioridad explicable y verificaciones recomendadas.

## Público objetivo

La plataforma está pensada para facultades, laboratorios, áreas de mantenimiento, responsables de infraestructura, equipos técnicos y grupos académicos que requieren observar la calidad operativa de la energía sin desplegar un SCADA ni introducir automatización eléctrica.

## Principios

| Principio | Implicancia |
|---|---|
| Diagnóstico antes que actuación | El software informa, no controla. |
| Contratos antes que hardware | El hardware debe emitir datos normalizados. |
| Evidencia antes que conclusión | El sistema no fabrica causa raíz. |
| Datos antes que intuición | Se prioriza por métricas y trazabilidad. |
| FOSS y bajo costo | Se privilegian herramientas abiertas y reproducibles. |
| Seguridad física primero | Ningún dato justifica una instalación insegura. |

## Capacidades principales

- Ingesta contractual de telemetría y health.
- Buffer edge con store-and-forward.
- Broker MQTT con autenticación y control de topics.
- Persistencia core con soporte geoespacial.
- Diagnóstico asistido con hipótesis no causales.
- Priorización explicable por severidad, criticidad, alcance, recurrencia y confianza.
- Dashboard operativo, métricas, reportes y exportaciones.
- Herramientas pre-físicas: entradas sintéticas, red degradada, perfiles runtime y bancada fake-input.

## Componentes de referencia

| Capa | Componente |
|---|---|
| Nodo físico | Sensores o microcontroladores homologados. |
| Edge | Gateway con SQLite y store-and-forward. |
| Transporte | Mosquitto MQTT. |
| Core | Servicios Go y PostgreSQL/PostGIS. |
| Diagnóstico | Incidentes, hipótesis, prioridad y estados. |
| Operación | API, dashboard, reportes y exportación. |
| Observabilidad | Prometheus y Grafana. |
| Pre-físico | Motor de datos sintéticos y bancada fake-input. |

## Resultado esperado

Una instalación piloto debe permitir responder:

1. Qué zona presenta evidencia anómala.
2. Qué tipo de evento es compatible con la evidencia.
3. Qué prioridad operativa tiene.
4. Qué datos respaldan esa prioridad.
5. Qué revisión técnica conviene realizar.
6. Qué límites tiene la evidencia.
