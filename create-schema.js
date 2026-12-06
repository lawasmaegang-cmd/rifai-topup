const fs = require('fs');
const schema = \generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Game {
  id           String    @id @default(cuid())
  slug         String    @unique
  name         String
  description  String?
  logo         String
  category     String    @default("POPULAR")
  isActive     Boolean   @default(true)
  supplierCode String?
  badge        String?
  orderCount   Int       @default(0)
  createdAt    DateTime  @default(now())
  products     Product[]
  orders       Order[]
}

model Product {
  id           String   @id @default(cuid())
  gameId       String
  name         String
  supplierCode String
  nominal      Int
  modalPrice   Int
  sellingPrice Int
  isActive     Boolean  @default(true)
  game         Game     @relation(fields: [gameId], references: [id], onDelete: Cascade)
  orderItems   Order[]

  @@unique([gameId, supplierCode])
}

model Order {
  id              String   @id @default(cuid())
  orderNumber     String   @unique
  gameId          String
  productId       String
  gameName        String
  productName     String
  nominal         Int
  sellingPrice    Int
  finalAmount     Int
  accountUserId   String
  accountZone     String?
  accountNickname String?
  paymentMethod   String
  contactPhone    String?
  contactEmail    String?
  status          String   @default("PENDING")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  game            Game     @relation(fields: [gameId], references: [id])
  product         Product  @relation(fields: [productId], references: [id])
}\;
fs.writeFileSync('prisma/schema.prisma', schema, 'utf8');
console.log('? schema.prisma created');
