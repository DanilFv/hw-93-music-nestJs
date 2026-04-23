import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Artist, ArtistSchema } from './schemas/artist.schema';
import { Album, AlbumSchema } from './schemas/album.schema';
import { Track, TrackSchema } from './schemas/track.schema';
import { ArtistsController } from './controllers/artists.controller';
import { AlbumsController } from './controllers/albums.controller';
import { TracksController } from './controllers/tracks.controller';

@Module({
    imports: [
        MongooseModule.forRoot('mongodb://localhost/music-nest'),
        MongooseModule.forFeature([
            { name: Artist.name, schema: ArtistSchema },
            { name: Album.name, schema: AlbumSchema },
            { name: Track.name, schema: TrackSchema },
        ]),
    ],
    controllers: [
        AppController,
        ArtistsController,
        AlbumsController,
        TracksController,
    ],
    providers: [AppService],
})
export class AppModule {}
