# QUADRA Tech Cloud - Landing Page

Esta es la landing page oficial de **QUADRA Tech Cloud**, una consultoría especializada en soluciones de Salesforce, automatización y estrategia en la nube.

## 🚀 Características

- **Diseño Moderno:** Interfaz de alta tecnología diseñada para el sector B2B.
- **Formulario de Leads Inteligente:** Captura de prospectos con integración de Formspree.
- **Confirmación vía WhatsApp:** Flujo de trabajo optimizado para contacto inmediato con el cliente.
- **Tecnologías:** React, TypeScript, Tailwind CSS, Framer Motion y Express.

## 🛠️ Instalación Local

Para ejecutar este proyecto en tu máquina local, sigue estos pasos:

1. **Clona el repositorio:**
   ```bash
   git clone <tu-url-de-github>
   cd quadra-tech-cloud
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno:**
   Crea un archivo `.env` en la raíz y añade:
   ```env
   FORMSPREE_FORM_ID=tu_id_de_formspree
   ```

4. **Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

El sitio estará disponible en `http://localhost:3000`.

## 📦 Despliegue

Este proyecto es una aplicación **Full-Stack (Express + Vite)**. Para que sea pública y funcional:

1. **Vercel:** Conecta tu repositorio de GitHub a Vercel. Detectará automáticamente la configuración.
2. **Railway / Render:** Ideal para aplicaciones con servidor Express. Simplemente conecta el repo y asegúrate de que el comando de inicio sea `npm start`.

---
Desarrollado con ❤️ por QUADRA Tech Cloud.
