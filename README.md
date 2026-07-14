# ALTYCAR · Catálogo de Bujías 🔴⚪

Aplicación web pública de **catálogo de aplicación de bujías** (NGK, DENSO, Champion y Motorcraft) para el negocio de repuestos **ALTYCAR**, orientada al mercado automotriz de **Latinoamérica**.

Funciona en **celulares y computadoras** desde el navegador, y puede **instalarse como app** (PWA) con uso sin conexión.

## ✨ Funciones

- 🔎 **Búsqueda por código** — escribe cualquier referencia NGK, DENSO, Champion o Motorcraft (con o sin guiones) y obtén la equivalencia en todas las marcas.
- 🚗 **Búsqueda por vehículo** — filtra por marca y modelo o escribe libremente (modelo, motor, año), al estilo del buscador avanzado de DENSO.
- 📖 **Catálogo de referencias cruzadas** — fichas con gap, rosca, hexágono, grado térmico y aplicaciones, filtrables por material (cobre, platino, iridio) y motos.
- 🎓 **Guía técnica de nomenclatura** — explica el grado térmico (rango de calor), cómo leer los códigos NGK / DENSO / Champion / Motorcraft (incluye los números de servicio SP de Ford), la resistencia interna ("R"), materiales, calibración (gap), torque y diagnóstico por color del electrodo.
- 📱 **PWA instalable** — icono propio, pantalla completa y funcionamiento sin internet gracias al service worker.
- 🎨 Tipografía suave y redondeada (Nunito / Nunito Sans), detalles minimalistas y paleta **blanco y rojo** tomada del logo oficial de ALTYCAR.

## 🚀 Cómo publicarla gratis (GitHub Pages)

1. En este repositorio ve a **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**, selecciona la rama y la carpeta `/ (root)`.
3. Guarda: en 1–2 minutos tu catálogo quedará público en `https://<tu-usuario>.github.io/<repositorio>/`.
4. Comparte ese enlace con tus clientes; desde el celular pueden tocar **"Agregar a pantalla de inicio"** para instalarla como app.

## 🛠 Personalización rápida

| Qué cambiar | Dónde |
|---|---|
| Número de WhatsApp del negocio | `index.html`, constante `ALTYCAR_WHATSAPP` (configurado: +58 414-917.81.94) |
| Dirección, correo, horario y MercadoLibre | `index.html`, sección **Nosotros** y pie de página |
| Agregar bujías nuevas | `index.html`, arreglo `BUJIAS` |
| Agregar vehículos nuevos | `index.html`, arreglo `VEHICULOS` |
| Colores de marca | `index.html`, variables CSS `--rojo`, `--rojo-oscuro`, etc. |

Para agregar una aplicación nueva solo añade una línea al arreglo `VEHICULOS`, por ejemplo:

```js
{marca:"Toyota", modelo:"Yaris", anos:"2006–2013", motor:"1.3L 2NZ-FE", bujia:"bkr5eya11", cant:4},
```

y, si la bujía no existe todavía, su ficha en `BUJIAS`.

## ⚠ Aviso

Los cruces de referencia, calibraciones y aplicaciones son **orientativos** y se publican como apoyo comercial. Antes de instalar, confirme siempre en el catálogo oficial del fabricante de la bujía y el manual del vehículo (para Motorcraft: [ford.com → Motorcraft](https://www.ford.com/support/category/motorcraft/)). NGK, DENSO, Champion y Motorcraft son marcas registradas de sus respectivos propietarios.
