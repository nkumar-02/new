import { Controller, Get, Render } from '@nestjs/common';

@Controller('about')
export class AboutController {
  @Get()
  @Render('about')
  getAbout() {
    return {
      title: 'About Us',
      hospitalName: 'Iswarya Hospital',
    };
  }
}
