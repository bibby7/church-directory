import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const locations = [
  { name: "Chicago", city: "Chicago", state: "IL" },
  { name: "Danville", city: "Danville", state: "IL" },
  { name: "Detroit", city: "Detroit", state: "MI" },
  { name: "Galesburg", city: "Galesburg", state: "IL" },
  { name: "Indianapolis", city: "Indianapolis", state: "IN" },
  { name: "Los Angeles", city: "Los Angeles", state: "CA" },
  { name: "Port Huron", city: "Port Huron", state: "MI" },
  { name: "Racine", city: "Racine", state: "WI" },
  { name: "Rockford", city: "Rockford", state: "IL" },
  { name: "Sycamore", city: "Sycamore", state: "IL" },
  { name: "Saint Louis", city: "Saint Louis", state: "MO" },
  { name: "Terre Haute", city: "Terre Haute", state: "IN" },
  { name: "Wilmar", city: "Wilmar", state: "AR" }
];

async function main() {
  for (const loc of locations) {
    await prisma.location.upsert({
      where: { name: loc.name },
      update: {},
      create: loc,
    });
  }
}

main().finally(() => prisma.$disconnect());
