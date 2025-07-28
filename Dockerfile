FROM oven/bun:alpine AS build

WORKDIR /build

COPY ./bun.lock ./
COPY ./client/package.json ./

COPY ./client/src ./src
COPY ./client/public ./public
COPY ./client/index.html ./

COPY ./client/biome.json ./

COPY ./client/tsconfig.app.json ./
COPY ./client/tsconfig.json ./
COPY ./client/tsconfig.node.json ./

COPY ./client/vite.config.ts ./

COPY shared/components.json ./

RUN bun install

RUN bun run build

USER nobody