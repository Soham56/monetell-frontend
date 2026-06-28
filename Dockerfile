FROM node:26-alpine AS build-phase

WORKDIR /app

ARG VITE_CLERK_PUBLISHABLE_KEY
ARG VITE_API_BASE_URL

COPY package*.json .

RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .
RUN npm run build

FROM nginx:1.30-alpine AS runner

COPY nginx.conf /etc/nginx/nginx.conf


COPY --chown=nginx:nginx --from=build-phase /app/dist /usr/share/nginx/html
USER nginx

EXPOSE 8080

# Start Nginx directly with custom config
CMD ["nginx", "-g", "daemon off;", "-c", "/etc/nginx/nginx.conf"]