import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Render,
  Query,
} from '@nestjs/common';
import { BlogService } from './blog.service';
import { BlogPost } from '@/database/schemas/blogpost.schema';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get('api/all')
  async getAllBlogPostsApi() {
    return this.blogService.findAll(100, 0);
  }

  @Get()
  @Render('blog/list')
  async getAllBlogPosts(
    @Query('page') page: string = '1',
    @Query('category') category?: string,
  ) {
    const pageNum = parseInt(page) || 1;
    const limit = 10;
    const skip = (pageNum - 1) * limit;

    let posts;
    let total;

    if (category) {
      posts = await this.blogService.findByCategory(category);
      total = posts.length;
      posts = posts.slice(skip, skip + limit);
    } else {
      posts = await this.blogService.findAll(limit, skip);
      total = await this.blogService.count();
    }

    const totalPages = Math.ceil(total / limit);

    return {
      title: 'Blog | Iswarya Hospital',
      posts,
      currentPage: pageNum,
      totalPages,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1,
    };
  }

  @Get(':slug')
  @Render('blog/detail')
  async getBlogPostBySlug(@Param('slug') slug: string) {
    const post = await this.blogService.findBySlug(slug);
    if (!post) {
      throw new Error('Blog post not found');
    }

    // Get related posts (same category)
    const relatedPosts = await this.blogService.findByCategory(post.category);
    const filtered = relatedPosts
      .filter((p) => p.slug !== slug)
      .slice(0, 3);

    return {
      title: `${post.title} - Iswarya Hospital Blog`,
      post,
      relatedPosts: filtered,
    };
  }

  // Admin endpoints
  @Post()
  async createBlogPost(@Body() blog: Partial<BlogPost>) {
    return this.blogService.create(blog);
  }

  @Put(':slug')
  async updateBlogPost(
    @Param('slug') slug: string,
    @Body() blog: Partial<BlogPost>,
  ) {
    return this.blogService.update(slug, blog);
  }

  @Delete(':slug')
  async deleteBlogPost(@Param('slug') slug: string) {
    return this.blogService.delete(slug);
  }
}
