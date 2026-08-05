import { PrismaClient } from './src/generated/prisma/index.js';

const prisma = new PrismaClient();

async function main() {
    const sessions = await prisma.session.findMany({ include: { user: true } });
    console.log("Sessions in DB:", sessions.length);
    if (sessions.length > 0) {
        console.log("First session token:", sessions[0].token);
        console.log("User email:", sessions[0].user.email);
    }
}

main().catch(console.error).finally(() => prisma.$disconnect());
