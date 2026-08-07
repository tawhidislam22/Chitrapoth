FROM node:20-slim AS builder
WORKDIR /app

# Install build tools needed for some native modules
RUN apt-get update && apt-get install -y python3 make g++ git && rm -rf /var/lib/apt/lists/*

# Enable corepack and activate the pnpm version from package.json
RUN corepack enable && corepack prepare pnpm@10.27.0 --activate

COPY package.json pnpm-lock.yaml tsconfig.json tsup.config.ts ./
COPY prisma ./prisma
COPY src ./src

RUN pnpm install --frozen-lockfile
# Use tsup bundle build (runs prisma generate then tsup)
RUN pnpm run build

FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN corepack enable && corepack prepare pnpm@10.27.0 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod

# Copy built artifacts and prisma client
COPY --from=builder /app/dist ./dist
# Copy generated Prisma client so externalized imports resolve at runtime
COPY --from=builder /app/src/generated/prisma ./src/generated/prisma
COPY --from=builder /app/prisma ./prisma

EXPOSE 5000
CMD ["node", "dist/server.js"]
