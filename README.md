# Biblioteca de Roscas — App de escritorio

Consulta rápida de datos dimensionales de roscas para mecanizado.

## Normas incluidas
- **M** — Métrica ISO (M1 → M48)
- **MF** — Métrica fina ISO
- **UNC** — Unified National Coarse
- **UNF** — Unified National Fine
- **UNJF** — Unified National Fine (fondo redondeado, aeronáutica)

## Datos por rosca
- Ø nominal y paso
- Ø menor mín/máx — **interior** (tuerca) en calidad 6H o 4H
- Ø mayor mín/máx — **exterior** (tornillo) en calidad 6g o 4h
- **Ø de taladrado previo** (destacado)

---

## Requisitos
- [Node.js](https://nodejs.org/) v18 o superior

## Instalación y arranque

```bash
# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Arrancar la app
npm run dev
```

Abre el navegador en **http://localhost:5173**

## Uso como app de escritorio (opcional)
Puedes anclar `http://localhost:5173` como PWA en Chrome/Edge:
- Chrome → menú (⋮) → "Guardar e instalar esta página"
- Aparecerá como app nativa en tu escritorio

---

## Actualizar datos
Los datos están en `src/data.js`. Cada entrada sigue este formato:

```js
{
  n: 'M',          // norma
  des: 'M8',       // designación
  mm: 8.0,         // diámetro nominal (mm)
  p: 1.25,         // paso (mm)
  i6H: { mn: 6.647, mx: 6.912 },   // interior 6H: Ø menor mín/máx
  i4H: { mn: 6.694, mx: 6.826 },   // interior 4H: Ø menor mín/máx
  e6g: { mn: 6.408, mx: 6.466 },   // exterior 6g: Ø mayor mín/máx
  e4h: { mn: 6.438, mx: 6.466 },   // exterior 4h: Ø mayor mín/máx
  drill: 6.80,     // Ø taladrado previo (mm)
}
```
