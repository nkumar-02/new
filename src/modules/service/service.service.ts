import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Service } from '@/database/schemas/service.schema';

@Injectable()
export class ServiceService {
  constructor(
    @InjectModel('Service') private serviceModel: Model<Service>,
  ) {}

  async findAll(): Promise<Service[]> {
    return this.serviceModel.find().exec();
  }

  async findBySlug(slug: string): Promise<Service> {
    return this.serviceModel.findOne({ slug }).exec();
  }

  async create(service: Partial<Service>): Promise<Service> {
    const newService = new this.serviceModel(service);
    return newService.save();
  }

  async update(slug: string, service: Partial<Service>): Promise<Service> {
    return this.serviceModel.findOneAndUpdate({ slug }, service, { new: true }).exec();
  }

  async delete(slug: string): Promise<any> {
    return this.serviceModel.findOneAndDelete({ slug }).exec();
  }
}
