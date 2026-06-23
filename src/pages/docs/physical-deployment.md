---
layout: ../../layouts/DocsLayout.astro
title: Despliegue físico estándar
description: Ruta de despliegue físico seguro para Smart Energy Campus.
---

# Despliegue físico estándar

El despliegue físico debe ocurrir por celdas diagnósticas, no por expansión masiva. Una celda diagnóstica es un conjunto acotado de zonas, activos, nodos y gateway bajo autorización, procedimiento y retiro definidos.

## Regla de seguridad

```text
Un dato útil no compensa una instalación insegura.
Un hardware funcional no compensa un contrato incumplido.
```

## Celda diagnóstica mínima

| Elemento | Requisito |
|---|---|
| Zona | Laboratorio, aula o ambiente definido. |
| Gateway | Edge con SQLite y health. |
| Nodos | Dispositivos homologados, no actuadores. |
| Energía | Alimentación segura y documentada. |
| Montaje | Gabinete, cableado y etiqueta. |
| Red | Ruta hacia broker/core o buffer local. |
| Retiro | Procedimiento definido antes de instalar. |

## Secuencia de despliegue

1. Autorización institucional.
2. Diseño físico seguro.
3. Homologación de hardware.
4. Prueba en bancada.
5. Backend real operativo.
6. Instalación controlada.
7. Commissioning.
8. Línea base.
9. Reporte semanal.
10. Cierre o ajuste.

## Roles mínimos

| Rol | Responsabilidad |
|---|---|
| Responsable eléctrico | Aprueba puntos, condiciones y seguridad física. |
| Responsable SST | Revisa riesgos, EPP y condiciones de trabajo. |
| Responsable software | Mantiene contratos, manifiestos y trazabilidad. |
| Operador de celda | Revisa dashboard, bitácora y reportes. |
| Custodio de datos | Define acceso, retención y minimización. |

## Prohibiciones

- No se mide red eléctrica real sin autorización técnica.
- No se conectan relés o actuadores a cargas reales.
- No se abre tablero sin procedimiento y responsable.
- No se instalan sensores no homologados en campo.
- No se usan datos de laboratorio como evidencia de campo.

## Commissioning

El commissioning debe comprobar:

| Verificación | Resultado esperado |
|---|---|
| Gateway health | Accepted contractual. |
| Node health | Accepted contractual. |
| Telemetría válida | Accepted o quarantine justificada. |
| Sensor silencioso | Estado `GRAY`. |
| Broker/core disponible | Ruta completa funcional. |
| Reporte | Generable con disclaimer. |
| Seguridad | Cero incidentes. |

## Línea base

Durante la línea base no se emiten conclusiones de inversión. Se miden disponibilidad, calidad de datos, estados `GRAY`, falsos positivos, eventos reales y estabilidad del backend.
