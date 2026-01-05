# 🐕 Tu Primer Perro con Fetch

Aplicación React que muestra imágenes aleatorias de perros usando la API de Dog CEO.

## Características

- ✨ Componente `RandomDog` que carga una imagen aleatoria al iniciar
- 🔄 Usa `useEffect` para hacer la petición al montar el componente
- ⏳ Muestra un mensaje de "Cargando..." mientras se obtiene la imagen
- 🎨 Estilizado con Tailwind CSS
- 🎲 Botón para cargar otro perro aleatorio

## Instalación

```bash
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## API

La aplicación consume la API de Dog CEO:
- Endpoint: `https://dog.ceo/api/breeds/image/random`
- Respuesta: JSON con la URL de la imagen en el campo `message`
