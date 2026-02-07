import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Render,
} from '@nestjs/common';
import { ServiceService } from './service.service';
import { Service } from '@/database/schemas/service.schema';

@Controller('services')
export class ServiceController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get('api/all')
  async getAllServicesApi() {
    return this.serviceService.findAll();
  }

  @Get()
  @Render('services/list')
  async getAllServices() {
    const services = await this.serviceService.findAll();
    
    return {
      title: 'Our Services | Iswarya Hospital',
      services,
    };
  }

  @Get(':slug')
  @Render('services/detail')
  async getServiceBySlug(@Param('slug') slug: string) {
    const service = await this.serviceService.findBySlug(slug);
    if (!service) {
      throw new Error('Service not found');
    }
    return {
      title: `${service.name} - Iswarya Hospital`,
      service,
    };
  }

  // Admin endpoints
  @Post()
  async createService(@Body() service: Partial<Service>) {
    return this.serviceService.create(service);
  }

  @Put(':slug')
  async updateService(
    @Param('slug') slug: string,
    @Body() service: Partial<Service>,
  ) {
    return this.serviceService.update(slug, service);
  }

  @Delete(':slug')
  async deleteService(@Param('slug') slug: string) {
    return this.serviceService.delete(slug);
  }
}
