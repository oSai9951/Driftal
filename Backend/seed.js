require('dotenv').config();
const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const InterfaceLog = require('./models/InterfaceLog');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/Driftal';

async function seed(n = 10000, clear = false) {
  await mongoose.connect(MONGO_URI);
  console.log('Connected for seeding');

  if (clear) {
    await InterfaceLog.deleteMany({});
    console.log('Old data cleared');
  }

  const statuses = ['SUCCESS', 'WARNING', 'ERROR', 'CRITICAL'];
  const interfaces = [
    'SF_EmployeeSync',
    'SF_PayrollSync',
    'ECP_Upsert',
    '3P_TimeSheet',
    'Benefits_Export'
  ];

  const batchSize = 1000;
  for (let i = 0; i < n; i += batchSize) {
    const batch = [];
    for (let j = 0; j < Math.min(batchSize, n - i); j++) {
      const ts = new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30));
      batch.push({
        interfaceName: interfaces[Math.floor(Math.random() * interfaces.length)],
        integrationKey: faker.string.uuid().slice(0, 8),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        message: faker.lorem.sentence(),
        timestamp: ts,
        metadata: { durationMs: Math.floor(Math.random() * 2000) }
      });
    }
    await InterfaceLog.insertMany(batch);
    console.log(`Inserted ${Math.min(i + batchSize, n)} / ${n}`);
  }

  console.log('Seeding done');
  process.exit(0);
}

const count = parseInt(process.argv[2], 10) || 10000;
const clear = process.argv.includes('--clear');

seed(count, clear).catch(err => {
  console.error(err);
  process.exit(1);
});
