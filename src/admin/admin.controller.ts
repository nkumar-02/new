import { Controller, Get, Render } from '@nestjs/common';

@Controller('admin')
export class AdminController {
  @Get('dashboard')
  @Render('admin/dashboard')
  getDashboard() {
    return {
      title: 'Admin Dashboard - Iswarya Hospital',
    };
  }
}
