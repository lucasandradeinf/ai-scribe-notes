import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.patient.createMany({
    data: [
      {
        name: "John Doe",
        dob: new Date("1980-05-10"),
        externalId: "PAT-001",
      },
      {
        name: "Jane Smith",
        dob: new Date("1975-09-22"),
        externalId: "PAT-002",
      },
      {
        name: "Robert Johnson",
        dob: new Date("1990-03-15"),
        externalId: "PAT-003",
      },
    ],
    skipDuplicates: true,
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
