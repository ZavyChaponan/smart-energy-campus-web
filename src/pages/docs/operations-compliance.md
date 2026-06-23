---
layout: ../../layouts/DocsLayout.astro
title: Operación y cumplimiento
description: Operación institucional, seguridad y cumplimiento normativo.
---

# Operación y cumplimiento

El sistema debe operar como herramienta institucional, no como experimento informal. Antes del campo se requieren gobernanza, responsables, matriz de riesgos, diseño físico seguro, datos mínimos y autorización.

## Ámbitos de cumplimiento

| Ámbito | Implicancia |
|---|---|
| Seguridad y salud | Procedimientos, responsables, prevención y suspensión ante riesgo. |
| Seguridad eléctrica | No intervenir puntos energizados sin autorización competente. |
| Datos personales | Minimización de reportes humanos, roles y logs. |
| Gobierno digital | Interoperabilidad, seguridad digital, API y trazabilidad. |
| Contratación pública | Especificaciones neutrales si se adquiere hardware o servicio. |

## Roles operativos

| Rol | Responsabilidad |
|---|---|
| Sponsor académico | Alcance y continuidad institucional. |
| Responsable técnico eléctrico | Seguridad física y puntos de medición. |
| Responsable SST | Riesgos, EPP y condiciones de trabajo. |
| Responsable software | Contratos, despliegue y operación del backend. |
| Operador técnico | Dashboard, bitácora y revisión. |
| Custodio de datos | Acceso, retención y minimización. |

## Operación diaria

1. Verificar dashboard y estados de zona.
2. Revisar incidentes P1/P2.
3. Confirmar health de gateway y nodos.
4. Revisar `GRAY` prolongados.
5. Registrar acciones humanas.
6. Generar reportes periódicos.
7. Mantener bitácora y evidencias.

## Suspensión

La operación debe suspenderse ante riesgo eléctrico, incidente SST, cableado inseguro, hardware no homologado, exposición de datos no autorizada, backend inestable o cualquier indicio de actuación física.

## Reportes

Los reportes deben incluir evidencia, límites, hipótesis compatibles, prioridad explicable, estados, métricas internas y verificaciones recomendadas. No deben declarar causa raíz automática.
