# syntax=docker/dockerfile:1
# ToolMate API image (CI-05). Multi-stage: dependencies -> test -> production
# dependencies -> minimal non-root runtime (SQA plan 10.4, QR-07, QO-08).

ARG NODE_IMAGE=node:22-alpine

# 1. All dependencies, installed exactly from the lockfile
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# 2. Test stage: lint and tests must pass inside a clean container
FROM deps AS test
COPY eslint.config.js jest.config.js ./
COPY src ./src
COPY tests ./tests
RUN npm run lint && npm run test:ci

# 3. Production dependencies only (no Jest, ESLint or Supertest in the image)
FROM ${NODE_IMAGE} AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# 4. Runtime: patched OS packages, package managers removed (not needed at run
#    time and a source of CVEs), runs as the unprivileged "node" user
FROM ${NODE_IMAGE} AS runtime
ENV NODE_ENV=production PORT=3000
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /opt/yarn-* \
 && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /usr/local/bin/yarn /usr/local/bin/yarnpkg
WORKDIR /app
COPY --from=prod-deps --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node package.json ./
COPY --chown=node:node src ./src
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "src/server.js"]
