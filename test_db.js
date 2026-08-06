import { prisma } from './src/app/lib/prisma.ts';

async function main() {
    const users = await prisma.user.findMany();
    console.log("Total Users in DB:", users.length);
    
    const accounts = await prisma.account.findMany();
    console.log("Total Accounts in DB:", accounts.length);
    if (accounts.length > 0) {
        console.log("Providers found:", accounts.map(a => a.providerId).join(", "));
    }

    const sessions = await prisma.session.findMany();
    console.log("Total Sessions in DB:", sessions.length);
}

main().catch(console.error).finally(() => prisma.$disconnect());
