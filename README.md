# ka-FÉ Vadit

Sitio web estático para un restaurante de café boutique llamado **ka-FÉ Vadit**. El diseño combina la elegancia de la rosa con la calidez del café, usando un layout moderno, responsive y con funcionalidades dinámicas.

## Características principales

- Landing page con carrusel hero y presentación de marca.
- Menú interactivo para café y postres con carrito de compras dinámico.
- Modo claro / oscuro con persistencia en `localStorage`.
- Consumo de API de clima externa para recomendar bebidas según la temperatura local.
- Diseño responsive para móvil, tablet y escritorio.
- Animaciones suaves con AOS.

## Estructura del proyecto

- `index.html` - página principal.
- `styles.css` - estilos personalizados.
- `app.js` - lógica de carrito, tema y clima.
- `README.md` - documentación del proyecto.

## Instrucciones de uso

1. Abre el archivo `index.html` en tu navegador.
2. Alternativamente, usa un servidor local si prefieres:

```bash
cd "c:\Users\VaditSabrina\Desktop\⚝Murderess⚝\CODES\Plataformas-Web\ka-FÉ Vadit"
# Con Python 3
python -m http.server 8080
```

3. Visita `http://localhost:8080`.

## Despliegue en GitHub y Netlify

1. Inicializa el repositorio en la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Proyecto base ka-FÉ Vadit: landing page, carrito y clima"
```

2. Sube el repositorio a GitHub.

3. Para publicar en Netlify, crea un nuevo sitio y conecta el repositorio. Netlify reconocerá el sitio estático y publicará `index.html`.

## Notas

- El sitio utiliza un endpoint de Open-Meteo sin llave para obtener datos de clima.
- Si el usuario rechaza geolocalización, se emplea una ubicación de respaldo.
- El carrito segestiona totalmente en el navegador.