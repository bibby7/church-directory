import express from "express";
import cors from "cors";
import { PrismaClient, MembershipStatus } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

const LOCATION_SEED = [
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

async function seedLocations() {
  for (const loc of LOCATION_SEED) {
    await prisma.location.upsert({
      where: { name: loc.name },
      update: {},
      create: loc,
    });
  }
}

app.get("/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ ok: true });
});

app.get("/locations", async (_req, res) => {
  const locations = await prisma.location.findMany({ orderBy: { name: "asc" } });
  res.json(locations);
});

app.get("/members", async (req, res) => {
  const { locationId, status } = req.query;
  const members = await prisma.member.findMany({
    where: {
      locationId: locationId ? String(locationId) : undefined,
      membershipStatus: status ? String(status) : undefined,
      deletedAt: null,
    },
    include: { rolesHeld: true, groups: true },
    orderBy: { lastName: "asc" },
  });
  res.json(members);
});

app.post("/members", async (req, res) => {
  const data = req.body;
  if (!data.firstName || !data.lastName || !data.locationId || !data.joinedAt) {
    return res.status(400).json({ error: "firstName, lastName, locationId, joinedAt required" });
  }
  const member = await prisma.member.create({ data });
  res.json(member);
});

app.put("/members/:id", async (req, res) => {
  const member = await prisma.member.update({ where: { id: req.params.id }, data: req.body });
  res.json(member);
});

app.delete("/members/:id", async (req, res) => {
  const member = await prisma.member.update({
    where: { id: req.params.id },
    data: { deletedAt: new Date(), membershipStatus: MembershipStatus.left },
  });
  res.json(member);
});

const port = process.env.PORT || 3000;
app.listen(port, async () => {
  await seedLocations();
  console.log(`API running on :${port}`);
});
