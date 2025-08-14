# 🥂 Bebidas React — Buscador de Recetas y Generador de Tragos con IA

Aplicación web desarrollada en **React + TypeScript** que combina la búsqueda de recetas de tragos en línea con un generador inteligente impulsado por **IA**.  
El usuario puede explorar recetas, ver los detalles de cada bebida, guardar sus favoritas y crear nuevas ideas de tragos gracias a la integración con **Streamtext** y **OpenRouter**.  
Este es un proyecto para mi portafolio.

---

## 🚀 Características

- 🔍 **Búsqueda en línea** de recetas de tragos por nombre o ingrediente mediante API pública.
- 📄 **Vista detallada** de cada receta con ingredientes e instrucciones.
- ❤️ **Favoritos**: guardar y consultar tus tragos preferidos.
- 🤖 **Generador con IA**: crea recetas únicas de tragos a partir de descripciones o ingredientes ingresados por el usuario.
- 🎨 **Interfaz moderna** usando **Tailwind CSS**.
- ⚡ **Performance optimizada** con **Zustand** para el manejo de estado global.

---

## 🛠️ Tecnologías utilizadas

- **React 18** + **TypeScript**
- **Vite** (entorno de desarrollo rápido)
- **Tailwind CSS** (estilos)
- **Zustand** (state management)
- **Axios** (consumo de API)
- **Streamtext** (renderizado eficiente de respuestas en tiempo real)
- **OpenRouter** (conexión a modelos de IA para generar recetas)
- API pública: [TheCocktailDB](https://www.thecocktaildb.com/api.php)

---

## 📂 Estructura del proyecto

```
src/
 ├── components/        # Componentes reutilizables (Header, Modal,GeneradorIA, etc.)
 ├── layouts/           # Layout principal
 ├── services/          # Llamadas a la API y a la IA
 ├── stores/            # Slices de Zustand para el manejo de estado
 ├── types/             # Tipos y definiciones TypeScript
 ├── utils/             # Funciones y validaciones
 └── views/             # Páginas principales (Home, Favoritos, Generador, etc.)
```

---

## 🧠 Funcionalidad IA

El **Generador de Recetas con IA** permite:
1. Ingresar una idea o ingredientes.
2. Generar una receta original con pasos e ingredientes sugeridos.
3. Recibir la respuesta en tiempo real gracias a **Streamtext**.
4. Experimentar y guardar las recetas creadas.

---

## 📜 Licencia

Este proyecto está bajo la licencia MIT.  
Puedes usarlo, modificarlo y distribuirlo libremente, citando la fuente.

---

## 💡 Autor

Desarrollado por **Jeziel Leyton**  
📧 [jeziel.leyton@gmail.com]  
🔗 [GitHub](https://github.com/JezielLeyton)
