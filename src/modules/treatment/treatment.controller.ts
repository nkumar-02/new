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
import { TreatmentService } from './treatment.service';
import { Treatment } from '@/database/schemas/treatment.schema';

@Controller('treatments')
export class TreatmentController {
  constructor(private readonly treatmentService: TreatmentService) {}

  @Get('api/all')
  async getAllTreatmentsApi() {
    return this.treatmentService.findAll();
  }

  @Get()
  @Render('treatments/list')
  async getAllTreatments(@Query('category') category?: string) {
    let treatments;
    if (category) {
      treatments = await this.treatmentService.findByCategory(category);
    } else {
      treatments = await this.treatmentService.findAll();
    }
    
    return {
      title: 'Our Treatments | Iswarya Hospital',
      treatments,
      selectedCategory: category || null,
    };
  }

  @Get(':slug')
  @Render('treatments/detail')
  async getTreatmentBySlug(@Param('slug') slug: string) {
    const treatment = await this.treatmentService.findBySlug(slug);
    if (!treatment) {
      throw new Error('Treatment not found');
    }
    return {
      title: `${treatment.name} - Iswarya Hospital`,
      treatment,
    };
  }

  // Admin endpoints
  @Post()
  async createTreatment(@Body() treatment: Partial<Treatment>) {
    return this.treatmentService.create(treatment);
  }

  @Put(':slug')
  async updateTreatment(
    @Param('slug') slug: string,
    @Body() treatment: Partial<Treatment>,
  ) {
    return this.treatmentService.update(slug, treatment);
  }

  @Delete(':slug')
  async deleteTreatment(@Param('slug') slug: string) {
    return this.treatmentService.delete(slug);
  }
}
