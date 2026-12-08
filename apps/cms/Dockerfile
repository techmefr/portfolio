FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN mkdir -p public/uploads && chown -R node:node /app
USER node
ENV NODE_ENV=production
RUN npm run build
EXPOSE 1337
CMD ["npm","run","start"]
