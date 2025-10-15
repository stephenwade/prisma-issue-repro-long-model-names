import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";

import { PrismaClient } from "./generated/prisma/client.js";

dotenvExpand.expand(dotenv.config({ quiet: true }));

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await seed();
  await demoIssue();
}

async function seed() {
  await prisma.aVeryVeryLongModelName.deleteMany();
  await prisma.aReallyLongModelName.deleteMany();
  await prisma.aReallyLongModelName.create({
    data: {
      verys: {
        create: [{}, {}],
      },
    },
  });
}

async function demoIssue() {
  const really = await prisma.aReallyLongModelName.findFirstOrThrow({
    include: {
      verys: true,
    },
  });

  console.log("loaded with Prisma:", really);

  const verys = await prisma.$queryRaw`
    SELECT v.* FROM "AVeryVeryLongModelName" v
    INNER JOIN "_AReallyLongModelNameToAVeryVeryLongModelName" rv
    ON v.id = rv."B"
    WHERE rv."A" = ${really.id}
  `;
  console.log("          expected:", { id: really.id, verys });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
