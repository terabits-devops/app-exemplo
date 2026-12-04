FROM node:20-alpine

WORKDIR /app

# Versão (commit) gravada na imagem, aparece em /health
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
ENV PORT=3000

COPY package.json server.js ./

# Não roda como root
USER node

EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]
