# 🌐 Portfólio Web & Painel Administrativo

Aplicação web do portfólio pessoal de **Tiago Santos**, composta pelo site público interativo e por um **painel administrativo (CMS)** completo para gerir projetos, stack tecnológico, perfil/currículo e mensagens de contacto.

API associada: [portfolio-backend](https://github.com/tiago3milio/portfolio-backend).

---

## ✨ Funcionalidades

### Portfólio Público (`/`)
- **Hero, Sobre Mim, Stack Tecnológico, Projetos e Contacto** sincronizados dinamicamente com a API (com fallbacks seguros caso os dados ainda não estejam carregados ou configurados)
- **Download / visualização do Currículo (PDF)** servido de forma segura pela API
- **Projetos publicados** apresentados pela ordem definida no painel, com modal de detalhes (*Saber mais*) e links para GitHub/Demo
- **Formulário de contacto** ligado diretamente à API (`POST /contact`) com proteção anti-spam (*honeypot*) e página de confirmação (`/obrigado`)
- **SEO, Privacidade e Analytics:** metadados dinâmicos, banner de consentimento de cookies (Google Analytics 4) e páginas legais (`/privacidade`, `/termos`)

### Painel Administrativo (`/admin`)
- **Dashboard (`/admin`):** métricas de projetos (publicados/rascunhos/destaques), contador de mensagens não lidas, projetos recentes com ações rápidas (*Pré-visualizar* e *Editar*) e atalhos de navegação
- **Projetos (`/admin/projects`):** criar, editar, eliminar, alternar entre **Publicado** e **Rascunho**, destacar projetos, filtrar/pesquisar e **reordenar** via drag-and-drop ou botões `↑ / ↓`
- **Stack Tecnológico (`/admin/skills`):** editar subtítulo e frase final da secção, adicionar/editar/remover/reordenar categorias e adicionar/remover/reordenar tecnologias dentro de cada categoria
- **Perfil & CV (`/admin/profile`):** gerir foto de perfil, nome, headline, biografia (*Hero* e *Sobre mim*), badge de disponibilidade, links sociais, contactos, upload/link do **Currículo em PDF** e lista **Stack Tecnológica Principal**
- **Mensagens (`/admin/messages`):** caixa de entrada com contador de não lidas na sidebar, filtros (`Todas`, `Não lidas`, `Lidas`), leitura, alternância de estado, resposta rápida por e-mail e eliminação
- **Feedback visual:** notificações *Toast* (`sonner`) adaptadas ao tema escuro em todas as operações

---

## 🛠 Tecnologias

- **Core:** React 19, TypeScript, Vite 7
- **Estilos & Animações:** Tailwind CSS 4, `motion`, `lucide-react`, `react-icons`
- **Estado & Dados:** TanStack Query (React Query), Axios
- **Formulários & Validação:** React Hook Form, Zod 4, `@hookform/resolvers`
- **Routing & Notificações:** React Router 8, Sonner

---

## 📂 Estrutura do Projeto

```text
portfolio-frontend/
├── public/                      # Assets estáticos (favicons, sitemap, robots, cv.md fallback)
├── src/
│   ├── api/                     # Cliente Axios e funções de comunicação (auth, projects, skills, user, contact)
│   ├── app/
│   │   ├── components/          # Secções públicas (Hero, About, Skills, Projects, Contact, Footer) e layout admin (Sidebar, Topbar)
│   │   ├── pages/
│   │   │   ├── admin/           # AdminLayout, Dashboard, ProjectsPage, SkillsPage, ProfilePage, MessagesPage
│   │   │   └── auth/            # Login, ForgotPassword, ResetPassword
│   │   └── schemas/             # Schemas Zod dos formulários
│   ├── hooks/                   # Hooks React Query (useAuth, useProjects, useSkills, useUser, useMessages, usePageMeta)
│   ├── lib/                     # Auth storage, analytics e dados de fallback (defaultSkills)
│   ├── providers/               # QueryProvider
│   ├── routes/                  # Router e ProtectedRoute
│   ├── styles/                  # tailwind.css e theme.css
│   └── types/                   # Tipagens TypeScript partilhadas
├── .env.example
├── netlify.toml                 # Configuração de build SPA e headers no Netlify
└── package.json
```

---

## ⚙️ Instalação e Arranque

Certifique-se de que o [portfolio-backend](https://github.com/tiago3milio/portfolio-backend) está em execução.

```bash
git clone https://github.com/tiago3milio/portfolio-frontend.git
cd portfolio-frontend
npm install
```

Copie o ficheiro de variáveis de ambiente:

```bash
cp .env.example .env
```

### 🔑 Variáveis de Ambiente

| Variável | Obrigatória | Descrição |
| --- | :---: | --- |
| `VITE_API_URL` | Sim | URL base da API backend (ex.: `http://localhost:3000`) |
| `VITE_SITE_URL` | Não | URL pública do site (sem barra final) usada em metadados/Open Graph |
| `VITE_GA_MEASUREMENT_ID` | Não | ID de medição do Google Analytics 4 (ex.: `G-XXXXXXXXXX`) |

---

## 📜 Scripts Disponíveis

```bash
# Servidor de desenvolvimento
npm run dev

# Verificação TypeScript + build de produção (gera dist/)
npm run build

# Análise estática com ESLint
npm run lint

# Pré-visualização local da build de produção
npm run preview
```

---

## 🗺 Rotas Principais

### Públicas
- `/` — Portfólio completo
- `/obrigado` — Confirmação após envio do formulário de contacto
- `/privacidade` — Política de Privacidade
- `/termos` — Termos de Uso

### Autenticação & Administração
- `/auth/login`, `/auth/forgot-password`, `/auth/reset-password`
- `/admin` — Dashboard
- `/admin/projects` — Gestão de projetos
- `/admin/skills` — Gestão de Stack Tecnológico
- `/admin/profile` — Perfil & CV
- `/admin/messages` — Caixa de mensagens

---

## 🚀 Deploy

O projeto inclui [netlify.toml](./netlify.toml) configurado para deploy SPA no **Netlify** (`npm run build`, diretório `dist` e fallback de rotas `/* -> /index.html`). Basta definir `VITE_API_URL` e `VITE_SITE_URL` nas variáveis de ambiente da plataforma.

---

## 👨‍💻 Autor

**Tiago Santos**
- LinkedIn: https://linkedin.com/in/tiago-santos-lk
- GitHub: https://github.com/tiago3milio
