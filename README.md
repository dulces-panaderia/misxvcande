# Invitación XV · Candela Banda

Sitio estático (HTML + CSS + JS), sin build ni dependencias.

Link de la invitación: https://misxvcande.vercel.app

## Subir a Git
```bash
git init
git add .
git commit -m "Invitación XV Candela"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

## Desplegar en Vercel
1. En vercel.com → **Add New… → Project** → importá el repositorio.
2. **Framework Preset: Other**. Dejá vacíos *Build Command* y *Output Directory* (la raíz es la carpeta del proyecto).
3. **Deploy**. Listo.

## Antes de publicar (js/script.js, bloque `CONFIG` al inicio)
- `direccion`: dirección del salón.
- `limite`: fecha límite para confirmar asistencia.

## Invitaciones personales
Abrí `https://misxvcande.vercel.app/generador` → escribí cada invitado y la cantidad de personas → copiá el link o enviá por WhatsApp.
Cada link muestra "Para [nombre]" en el sobre, el pase en "Confirmar asistencia" y arma el mensaje de WhatsApp con nombre y cantidad.

## Estructura
```
index.html        invitación
generador.html    generador de links personales (no indexado)
css/styles.css
js/script.js      datos (CONFIG) y lógica
assets/           fondo, fotos, QR del álbum y música
vercel.json       URLs limpias y caché
```
