import mongoose from 'mongoose';
import * as argon2 from 'argon2';
import { randomUUID } from 'node:crypto';

const MONGO_URI = 'mongodb://localhost/music-nest';

const run = async () => {
    await mongoose.connect(MONGO_URI);

    const db = mongoose.connection.db;

    if (!db) {
        console.error('Не удалось подключиться к базе данных');
        process.exit(1);
    }

    await db.dropDatabase();

    const passwordHash = await argon2.hash('123');

    const adminId = new mongoose.Types.ObjectId();
    const userId = new mongoose.Types.ObjectId();

    await db.collection('users').insertMany([
        {
            _id: adminId,
            username: 'admin',
            email: 'admin@test.com',
            password: passwordHash,
            role: 'admin',
            token: randomUUID(),
        },
        {
            _id: userId,
            username: 'user',
            email: 'user@test.com',
            password: passwordHash,
            role: 'user',
            token: randomUUID(),
        },
    ]);

    const artistId = new mongoose.Types.ObjectId();
    await db.collection('artists').insertOne({
        _id: artistId,
        name: 'Linkin Park',
        description: 'Легендарная рок-группа',
        photo: '/uploads/linkin_park.jpg',
    });

    const albumId = new mongoose.Types.ObjectId();
    await db.collection('albums').insertOne({
        _id: albumId,
        title: 'Meteora',
        artist: artistId,
        release_date: 2003,
        photo: '/uploads/meteora.jpg',
    });

    await db.collection('tracks').insertOne({
        title: 'Numb',
        album: albumId,
        track_number: 13,
        duration: '3:07',
    });

    console.log('Admin: admin@test.com / 123');
    console.log('User: user@test.com / 123');

    await mongoose.disconnect();
};

run().catch(console.dir);
