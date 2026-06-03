# GTD App — Setup

## 1. Instalar dependencias

```bash
npm install
```

## 2. Configurar Supabase

1. Creá un proyecto en [supabase.com](https://supabase.com)
2. Corré en orden en el SQL Editor:
   - `supabase/schema.sql` (tabla tasks + RLS)
   - `supabase/schema_projects.sql` (tabla projects + RLS)
3. En Authentication → Providers, asegurate de tener habilitado **Email**
4. Creá tu usuario en Authentication → Users
5. (Opcional) Semillá tus proyectos de trabajo editando el comentario al final de `schema_projects.sql` con tu user ID

## 3. Variables de entorno

```bash
cp .env.local.example .env.local
```

Completá con tus credenciales:
- `NEXT_PUBLIC_SUPABASE_URL` → Project URL (Supabase → Project Settings → API)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → anon / public key
- `ANTHROPIC_API_KEY` → API key de Anthropic (console.anthropic.com)

## 4. Correr en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 5. Deploy en Vercel

```bash
# Instalar Vercel CLI si no lo tenés
npm i -g vercel

# Deploy
vercel
```

O conectá el repo en [vercel.com](https://vercel.com) y agregá las env vars del paso 3.

## Estructura del proyecto

```
src/
├── app/
│   ├── (app)/              # Rutas protegidas
│   │   ├── layout.tsx      # Layout con TopBar + BottomNav
│   │   ├── trabajo/        # Módulo Trabajo
│   │   ├── personal/       # Módulo Personal
│   │   └── hoy/            # Vista de hoy (vencidas + hoy)
│   ├── login/              # Login con email/password
│   ├── layout.tsx
│   └── page.tsx            # Redirect → /trabajo
├── components/
│   ├── layout/             # TopBar, BottomNav
│   ├── tasks/              # TaskBoard, TaskCard, TaskForm, SectionColumn, TodayView
│   └── ui/                 # Badge, Modal
├── lib/
│   ├── supabase/           # client, server, middleware
│   └── tasks.ts            # CRUD helpers
└── types/
    └── index.ts            # Task, Module, Section, Priority + constantes
```
