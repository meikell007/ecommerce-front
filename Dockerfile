# ============================================================
# Dockerfile — E-commerce Front (React + Vite)
# ============================================================

# ---------- Etapa 1: Build ----------
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar descriptores de dependencias primero (cache de capas)
COPY package*.json ./
RUN npm ci

# Copiar código fuente y compilar
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# ---------- Etapa 2: Runtime ----------
FROM node:18-alpine

WORKDIR /app

# Usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# Instalar serve para servir archivos estáticos
RUN npm install -g serve

# Copiar solo la carpeta dist (generada en el build)
COPY --from=builder --chown=nextjs:nodejs /app/dist ./dist

USER nextjs

EXPOSE 5173

# Servir la aplicación
CMD ["serve", "-s", "dist", "-l", "5173"]