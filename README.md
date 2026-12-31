# Salupi Crochet

Tienda de [salupicrochet.com](https://salupicrochet.com) con pedidos por WhatsApp.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist
```

Push a `main` publica en GitHub Pages.

## Productos desde el CRM

Con el CRM de Salupi abierto:

```bash
npm run crm        # trae los productos para revisarlos con npm run dev
npm run publicar   # los trae, compila y sube la web
```

Para que se publique sola: `npm run auto:instalar` (Linux; necesita que `git push` funcione sin pedir clave).

`src/data/products.js` y `public/fotos/crm/` los genera el CRM: no los edites a mano.

## Agregar un producto sin CRM

1. `npm run foto -- "Flores/original.jpg" ramo-de-tulipanes`
2. Copia el ejemplo de `src/data/products.js` y llena los datos.

El producto aparece solo en el catálogo, su categoría y el buscador. Más detalles en [AGENTS.md](AGENTS.md).
