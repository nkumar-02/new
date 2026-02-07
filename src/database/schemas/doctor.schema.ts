import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Doctor extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  specialty: string;

  @Prop()
  image: string;

  @Prop()
  bio: string;

  @Prop()
  experience: string;

  @Prop()
  qualifications: string;

  @Prop()
  hospital_id: string;

  @Prop()
  slug: string;

  @Prop({ type: [String] })
  expertise: string[];

  @Prop({ type: Date })
  createdAt: Date;

  @Prop({ type: Date })
  updatedAt: Date;
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);
