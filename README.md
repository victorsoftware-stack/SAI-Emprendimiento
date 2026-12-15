# SAI Emprendimiento — Fundación SAI

Plataforma web de la **Fundación SAI** (Servicio · Aprendizaje · Innovación) diseñada para ayudar a jóvenes y emprendedores en Colombia a convertir ideas en negocios sostenibles, conectada con el ecosistema **SAI Empleo**, **Educación SAI** y **Fundación SAI**.

## Funcionalidades principales

- **Explorador de Convocatorias y Capital Semilla**: búsqueda inteligente con ideas populares en Colombia, filtro por los 32 departamentos y modalidad *100% Virtual Nacional*, etapa del proyecto, rango de financiación y opciones **sin capital inicial**, con cálculo de afinidad (`%`).
- **Copiloto Emprendedor IA (`/api/ai-mentor`)**: estructura ideas en lenguaje natural en un **Lean Canvas de 9 bloques**, estima inversión y precios en COP, sugiere 3 pasos de validación para la primera semana y recomienda convocatorias afines (compatible con `GEMINI_API_KEY` y con motor inteligente local de respaldo).
- **Estudio Emprendedor (`/emprendedor/mi-proyecto`)**:
  - Constructor de perfil del proyecto y Lean Canvas con barra de completitud (`0% - 100%`).
  - **Simulador Financiero en COP**: margen unitario, punto de equilibrio mensual, utilidad neta, tiempo de recuperación y 3 escenarios comparativos.
  - **Ruta Legal y Formalización en Colombia**: checklist interactivo (validación sin riesgo, precios, marca/WhatsApp, RUT DIAN, Ley 1780 y Fondo Emprender).
  - **Plan Ejecutivo Imprimible / PDF** (`/emprendedor/plan-imprimible`) y respaldo JSON.
- **Postulaciones, Guardados, Guías y Portales Multi-Rol**:
  - Seguimiento de postulaciones, sesiones Pitch y mensajería (`/emprendedor/postulaciones`).
  - Guías prácticas y diagnóstico de madurez emprendedora (`/guias`).
  - Panel de **Aliados / Incubadoras** (`/aliado`, publicación de convocatorias, evaluación de proyectos y directorio).
  - Panel de **Administración Fundación SAI** (`/admin`).
  - Interfaz bilingüe **ES / EN** y modo oscuro **Azul Medianoche Institucional**.

## Desarrollo local y pruebas

```bash
npm install
npm run dev
```

Pruebas y verificación:

```bash
npm test
npm run lint
npm run build
```

## Variables de entorno opcionales

- `GEMINI_API_KEY`: habilita el modo Gemini Flash-Lite en `/api/ai-mentor` (si no se define, usa el analizador local estructurado).
- `NEXT_PUBLIC_SITE_URL`: URL pública del portal.
- `NEXT_PUBLIC_SAI_WEB_URL`, `NEXT_PUBLIC_SAI_EMPLEO_URL`, `NEXT_PUBLIC_SAI_EDUCACION_URL`: enlaces entre portales del ecosistema SAI.
