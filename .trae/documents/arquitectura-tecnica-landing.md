## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[EmailJS Service]
    B --> D[Netlify/Vercel Hosting]

    subgraph "Frontend Layer"
        B
    end

    subgraph "External Services"
        C
        D
    end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (sitio estático)
- Email Service: EmailJS para formulario de contacto
- Hosting: Netlify o Vercel para despliegue automático

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Landing page única con todas las secciones en scroll vertical |

## 4. API definitions
No se requieren APIs backend. El formulario de contacto utilizará EmailJS para envío directo de emails.

## 5. Server architecture diagram
No aplica - sitio estático sin servidor backend.

## 6. Data model
No aplica - no hay persistencia de datos en esta implementación.