import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Treatment extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop()
  image: string;

  @Prop()
  slug: string;

  @Prop()
  category: string;

  @Prop()
  overview: string;

  @Prop({ type: [String] })
  procedures: string[];

  @Prop({ type: [String] })
  relatedTreatments: string[];

  @Prop({ type: Date })
  createdAt: Date;

  @Prop({ type: Date })
  updatedAt: Date;
}

export const TreatmentSchema = SchemaFactory.createForClass(Treatment);
