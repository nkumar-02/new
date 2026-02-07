import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DoctorModule } from './modules/doctor/doctor.module';
import { TreatmentModule } from './modules/treatment/treatment.module';
import { BlogModule } from './modules/blog/blog.module';
import { ServiceModule } from './modules/service/service.module';
import { ContactModule } from './modules/contact/contact.module';
import { AboutModule } from './modules/about/about.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/iswarya-hospital',
    ),
    DoctorModule,
    TreatmentModule,
    BlogModule,
    ServiceModule,
    ContactModule,
    AboutModule,
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
