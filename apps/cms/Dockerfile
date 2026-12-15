FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
# npm can omit platform-specific optional packages (npm/cli#4828).
# Resolve the native binary from the installed Rollup version, not a floating version.
RUN npm install --include=optional --no-audit --no-fund && \
    if ! node -e "require('rollup')" ; then \
      case "$(node -p 'process.arch')" in x64) arch=x64 ;; arm64) arch=arm64 ;; *) exit 1 ;; esac; \
      version="$(node -p "require('rollup/package.json').version")"; \
      npm install --no-save --package-lock=false --include=optional --no-audit --no-fund "@rollup/rollup-linux-$arch-gnu@$version"; \
    fi && node -e "require('rollup')"

COPY --chown=node:node . .
RUN mkdir -p public/uploads && chown node:node /app public public/uploads
USER node
ENV NODE_ENV=production
RUN npm run build
EXPOSE 1337
CMD ["npm","run","start"]
