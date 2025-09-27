
import { seedDatabase } from '@/app/actions/settings';

async function runSeed() {
    console.log('Starting to seed database...');
    try {
        await seedDatabase();
        console.log('Database seeded successfully!');
    } catch (error) {
        console.error("Error seeding database: ", error);
    }
}

runSeed();

    