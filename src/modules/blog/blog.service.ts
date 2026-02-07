import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BlogPost } from '@/database/schemas/blogpost.schema';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel('BlogPost') private blogPostModel: Model<BlogPost>,
  ) {}

  async findAll(limit: number = 10, skip: number = 0): Promise<BlogPost[]> {
    return this.blogPostModel
      .find()
      .sort({ publishedAt: -1 })
      .limit(limit)
      .skip(skip)
      .exec();
  }

  async findByCategory(category: string): Promise<BlogPost[]> {
    return this.blogPostModel
      .find({ category })
      .sort({ publishedAt: -1 })
      .exec();
  }

  async findBySlug(slug: string): Promise<BlogPost> {
    return this.blogPostModel.findOne({ slug }).exec();
  }

  async create(blog: Partial<BlogPost>): Promise<BlogPost> {
    const newBlog = new this.blogPostModel(blog);
    return newBlog.save();
  }

  async update(slug: string, blog: Partial<BlogPost>): Promise<BlogPost> {
    return this.blogPostModel.findOneAndUpdate({ slug }, blog, { new: true }).exec();
  }

  async delete(slug: string): Promise<any> {
    return this.blogPostModel.findOneAndDelete({ slug }).exec();
  }

  async count(): Promise<number> {
    return this.blogPostModel.countDocuments().exec();
  }
}
