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
import { DoctorService } from './doctor.service';
import { Doctor } from '@/database/schemas/doctor.schema';

@Controller('doctors')
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  @Get('api/all')
  async getAllDoctorsApi() {
    return this.doctorService.findAll();
  }

  @Get()
  @Render('doctors/list')
  async getAllDoctors(@Query('specialty') specialty?: string) {
    let doctors;
    if (specialty) {
      doctors = await this.doctorService.findBySpecialty(specialty);
    } else {
      doctors = await this.doctorService.findAll();
    }
    
    return {
      title: 'Our Expert Doctors | Iswarya Hospital',
      doctors,
      selectedSpecialty: specialty || null,
    };
  }

  @Get(':slug')
  @Render('doctors/detail')
  async getDoctorBySlug(@Param('slug') slug: string) {
    const doctor = await this.doctorService.findBySlug(slug);
    if (!doctor) {
      throw new Error('Doctor not found');
    }
    return {
      title: `${doctor.name} - Iswarya Hospital`,
      doctor,
    };
  }

  // Admin endpoints
  @Post()
  async createDoctor(@Body() doctor: Partial<Doctor>) {
    return this.doctorService.create(doctor);
  }

  @Put(':slug')
  async updateDoctor(
    @Param('slug') slug: string,
    @Body() doctor: Partial<Doctor>,
  ) {
    return this.doctorService.update(slug, doctor);
  }

  @Delete(':slug')
  async deleteDoctor(@Param('slug') slug: string) {
    return this.doctorService.delete(slug);
  }
}
