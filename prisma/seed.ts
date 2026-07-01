import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

    await prisma.role.upsert({
        where: { name: "USER" },
        update: {},
        create: {
            name: "USER",
            description: "Default user"
        }
    });

    await prisma.role.upsert({
        where: { name: "ADMIN" },
        update: {},
        create: {
            name: "ADMIN",
            description: "Administrator"
        }
    });

    await prisma.role.upsert({
        where: { name: "SUPER_ADMIN" },
        update: {},
        create: {
            name: "SUPER_ADMIN",
            description: "Super Administrator"
        }
    });

    console.log("Roles seeded.");
}

main()
.finally(() => prisma.$disconnect());