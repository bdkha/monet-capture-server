# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

# Stage 2: Production
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
# Cài toàn bộ deps (bao gồm devDeps) vì prisma CLI cần ts-node để parse prisma.config.ts
RUN npm ci
# Copy Prisma generated client từ builder
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
# Copy compiled app
COPY --from=builder /app/dist ./dist
# Copy prisma files cần thiết cho migrate deploy
COPY prisma ./prisma
COPY prisma.config.ts ./
EXPOSE 3000
# Chạy migrate trước khi start app
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]
