import { PrismaClient, Role, RideStatus, Tariff } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const driverUser = await prisma.user.upsert({ where: { email: "driver@taximeter.pro" }, update: {}, create: { email: "driver@taximeter.pro", name: "Amina Carter", role: Role.DRIVER, driver: { create: { rating: 4.92, plan: "Pro", commissionRate: 0, online: true, currentH3: "882a100d2dfffff" } } } });
  const passengerUser = await prisma.user.upsert({ where: { email: "passenger@taximeter.pro" }, update: {}, create: { email: "passenger@taximeter.pro", name: "Elena Park", role: Role.PASSENGER, passenger: { create: { plan: "Ride Plus" } } } });
  const passenger = await prisma.passenger.findUniqueOrThrow({ where: { userId: passengerUser.id } });
  const driver = await prisma.driver.findUniqueOrThrow({ where: { userId: driverUser.id } });
  await prisma.ride.create({ data: { passengerId: passenger.id, driverId: driver.id, tariff: Tariff.Comfort, status: RideStatus.ACTIVE, pickupLat: 40.7527, pickupLng: -73.9772, dropoffLat: 40.7308, dropoffLng: -73.9973, lockedKBalance: 1.12, estimate: 720 } });
}
main().finally(() => prisma.$disconnect());
