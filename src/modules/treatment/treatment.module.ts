import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TreatmentController } from './treatment.controller';
import { TreatmentService } from './treatment.service';
import { TreatmentSchema } from '@/database/schemas/treatment.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Treatment', schema: TreatmentSchema }]),
  ],
  controllers: [TreatmentController],
  providers: [TreatmentService],
})
export class TreatmentModule {}
