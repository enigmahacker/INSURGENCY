import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Seed hospitals
    const hospitals = await prisma.hospital.createMany({
        data: [
            {
                name: 'General Hospital',
                location: '123 Main St, Cityville',
                availableBeds: 20,
                totalRooms: 50,
            },
            {
                name: 'City Medical Center',
                location: '456 Elm St, Cityville',
                availableBeds: 15,
                totalRooms: 30,
            },
            {
                name: 'Health Care Hospital',
                location: '789 Oak St, Cityville',
                availableBeds: 10,
                totalRooms: 25,
            },
        ],
    });

    console.log(`${hospitals.count} hospitals seeded.`);

    // Seed additional data as needed
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });