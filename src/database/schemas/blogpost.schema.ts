import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class BlogPost extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  content: string;

  @Prop()
  excerpt: string;

  @Prop()
  image: string;

  @Prop()
  slug: string;

  @Prop()
  author: string;

  @Prop()
  category: string;

  @Prop({ type: Date })
  publishedAt: Date;

  @Prop({ type: [String] })
  tags: string[];

  @Prop({ type: Date })
  createdAt: Date;

  @Prop({ type: Date })
  updatedAt: Date;
}

export const BlogPostSchema = SchemaFactory.createForClass(BlogPost);
