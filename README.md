# 🎬 Content Creator Suite

**App para crear videos virales para TikTok, Reels y YouTube Shorts con Inteligencia Artificial**

![Version](https://img.shields.io/badge/version-1.0.0-purple)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Características

### 📦 Módulo 1: Video Clipper
- Sube videos largos y divídelos automáticamente en clips de 45-60 segundos
- Descarga videos desde URLs (YouTube, TikTok, Vimeo, etc.)
- Subtítulos automáticos con IA (Español e Inglés)
- Formato vertical 9:16 listo para redes sociales

### 📦 Módulo 2: Texto a Video
- Convierte historias de Reddit, Wattpad o textos propios en videos
- Voz con IA en Español e Inglés (4 voces por idioma)
- Videos de fondo automáticos (Gaming, Naturaleza, Ciudad, etc.)
- Subtítulos animados estilo TikTok viral
- Música de fondo sin copyright

## 🌐 Idiomas Soportados
- 🇪🇸 **Español** - Interfaz y voces completas
- 🇺🇸 **English** - Full interface and voices

---

## 🚀 Despliegue Gratuito en Vercel

### Paso 1: Crear cuenta en GitHub
1. Ve a [github.com](https://github.com)
2. Crea una cuenta gratuita
3. Verifica tu email

### Paso 2: Subir el código a GitHub
1. Crea un nuevo repositorio
2. Sube todos los archivos del proyecto
3. O usa GitHub Desktop para facilitar el proceso

### Paso 3: Desplegar en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Regístrate con tu cuenta de GitHub
3. Haz clic en "New Project"
4. Importa tu repositorio
5. Haz clic en "Deploy"
6. ¡Listo! Tu app estará en `tu-app.vercel.app`

---

## 📋 Variables de Entorno (Opcional)

Si quieres usar funcionalidades avanzadas, crea un archivo `.env`:

```env
# Base de datos (SQLite por defecto - no necesaria para Vercel)
DATABASE_URL="file:./dev.db"

# APIs de IA (opcional para funcionalidades completas)
OPENAI_API_KEY="tu-api-key"
```

---

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
bun install

# Ejecutar en desarrollo
bun run dev

# Abrir en el navegador
http://localhost:3000
```

---

## 📱 Plataformas Compatibles

| Plataforma | Formato | Duración |
|------------|---------|----------|
| TikTok | 9:16 vertical | 15-60 seg |
| Instagram Reels | 9:16 vertical | 15-90 seg |
| YouTube Shorts | 9:16 vertical | 15-60 seg |
| Stories | 9:16 vertical | 15 seg |

---

## 🛡️ Tecnologías

- **Framework**: Next.js 16 con App Router
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4 + shadcn/ui
- **IA**: z-ai-web-dev-sdk para TTS
- **Base de Datos**: Prisma ORM con SQLite

---

## 📄 Licencia

MIT License - Libre para uso personal y comercial

---

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

**Hecho con ❤️ para creadores de contenido**
# content-creator-suite
