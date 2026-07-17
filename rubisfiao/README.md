# RubisFiao · Control de fiados 🟢

App web **minimalista** para llevar el **control de cuentas por cobrar (fiado)** de un pequeño negocio, pensada para usarse en **un solo teléfono**.

Todo se guarda **en el propio teléfono** (sin base de datos ni internet): funciona 100 % sin conexión y se puede **instalar como app** (PWA).

## ✨ Qué hace

- 👥 **Control por cliente** — cada cliente tiene su nombre, su teléfono y el total que debe.
- 🧾 **Cargar cuentas sin base de datos de productos** — al registrar un fiado solo escribes el **nombre del producto/concepto** y su **precio en dólares**. Nada de catálogos.
- 💵 **Precios en dólares + tasa a bolívares (VES)** — guardas todo en dólares y defines la **tasa de cambio** una sola vez; la app muestra el monto en **Bs al momento de cobrar**.
- 📅 **Vencimiento por fecha** — cada cuenta se vence en una fecha específica (atajos: hoy, 1 semana, 15 o 30 días). Las vencidas se resaltan.
- 💚 **Abonos y saldos** — registra pagos parciales (abonos) o salda la cuenta completa.
- 🟢 **Recordatorio por WhatsApp** — un botón genera un mensaje listo con las cuentas pendientes, montos en $ y Bs, y fechas, y abre WhatsApp con el número del cliente.
- 🔒 **Privado y offline** — los datos nunca salen del teléfono; se guardan en el navegador (`localStorage`).

## 📲 Cómo usarla

1. Publica la carpeta (por ejemplo con **GitHub Pages**) o abre `index.html` en el navegador del teléfono.
2. Desde el celular toca **«Agregar a pantalla de inicio»** para instalarla como app.
3. Toca la **tasa** (arriba a la derecha) para configurarla.
4. **Nuevo cliente** → **Cargar cuenta** → cobra o envía el recordatorio por WhatsApp.

## 🗂 Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa (interfaz + lógica, todo en un archivo) |
| `manifest.json` | Datos de la PWA (nombre, icono, colores) |
| `sw.js` | Service worker: uso sin conexión |
| `icon.svg` | Icono de la app |

## 🔐 Copias de seguridad

Como los datos viven en el teléfono, si cambias de dispositivo o borras los datos del navegador, se pierden. Para no perder el historial, evita «borrar datos de navegación» de esta app.
