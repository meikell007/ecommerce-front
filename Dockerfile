# ============================================================
# Dockerfile — E-commerce Front (React + Vite + Nginx)
# ============================================================

# ---------- Etapa 1: Build ----------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Las llamadas API van a /api/... (mismo origen, sin CORS)
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL:-/api}

RUN npm run build

# ---------- Etapa 2: Nginx Runtime ----------
FROM nginx:alpine

# Copiar los archivos estáticos compilados
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar el template de nginx
COPY nginx.conf /etc/nginx/templates/default.conf.template

# El API Gateway ID se inyecta en tiempo de ejecución (no en build)
# nginx:alpine usa envsubst automáticamente en /etc/nginx/templates/*.template
ENV API_GATEWAY_ID=placeholder

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]
