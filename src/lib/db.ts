// // import { PrismaClient } from "@prisma/client"

// import { PrismaClient } from "@prisma/client/extension"

// const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

// export const prisma = globalForPrisma.prisma || new PrismaClient()

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// import { PrismaClient } from "@prisma/client"

// const prisma = new PrismaClient({
//   datasources: {
//     db: {
//       url: process.env.DATABASE_URL!,
//     },
//   },
// })

// export default prisma


// npm install prisma tsx @types/pg --save-dev --legacy-peer-deps
// npm install @prisma/client @prisma/adapter-pg dotenv --legacy-peer-deps