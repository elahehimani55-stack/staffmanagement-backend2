import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserLevel, AccountStatus } from './modules/users/entities/user.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  url: 'postgresql://staff_db_mj48_user:xDrInDf4aOK4JhkSg5XseM6JHY6lM1vB@dpg-d8v2ibnavr4c73ftiql0-a.oregon-postgres.render.com/staff_db_mj48',
  entities: [User],
  synchronize: false,
  ssl: { rejectUnauthorized: false },
});

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);

  const existing = await userRepo.findOne({ where: { nationalCode: '1234567890' } });
  if (existing) {
    console.log('کاربر قبلاً ساخته شده');
    process.exit(0);
  }

  const password = await bcrypt.hash('1234567890', 10);

  const user = userRepo.create({
    nationalCode: '1234567890',
    personnelCode: 'P001',
    firstName: 'الهه',
    lastName: 'ایمانی',
    password,
    level: UserLevel.LEVEL_1,
    role: 'ریاست کل',
    status: AccountStatus.ACTIVE,
    mustChangePassword: true,
  });

  await userRepo.save(user);
  console.log('کاربر با موفقیت ساخته شد');
  process.exit(0);
}

seed().catch(console.error);
