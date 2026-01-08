import { prisma } from '../lib/prisma';

export async function createPublishers() {
    const publishers = [
        { name: "Charles Scribner's Sons", address: "New York, USA" },
        { name: "Secker & Warburg", address: "London, UK" },
        { name: "Bloomsbury", address: "London, UK" },
        { name: "Doubleday", address: "New York, USA" },
        { name: "T. Egerton", address: "London, UK" },
        { name: "Harper", address: "New York, USA" },
        { name: "Simon & Schuster", address: "New York, USA" },
    ];

    for (const publisher of publishers) {
        await prisma.publisher.create({
            data: publisher
        });
    }

    console.log(`Seeded ${publishers.length} publishers successfully!`);
}