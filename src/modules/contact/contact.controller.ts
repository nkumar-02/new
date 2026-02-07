import { Controller, Get, Post, Body, Render } from '@nestjs/common';

@Controller('contact')
export class ContactController {
  @Get()
  @Render('contact')
  getContact() {
    return {
      title: 'Contact Us',
      hospitalName: 'Iswarya Hospital',
    };
  }

  @Post()
  async submitContact(@Body() body: any) {
    // TODO: In production, integrate with email service
    // For now, just log the contact request
    console.log('Contact form submission:', body);
    
    // Return success response or redirect
    return {
      success: true,
      message: 'Thank you for contacting us. We will get back to you soon.',
    };
  }
}
