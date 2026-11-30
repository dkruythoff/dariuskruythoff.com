# The site as one image: build the pages, then serve them with the site's
# own Caddy. Used by compose.prod.yml.
FROM node:26-alpine AS build
WORKDIR /app
COPY services/build .
RUN npm run build

FROM caddy:2-alpine
COPY services/caddy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv