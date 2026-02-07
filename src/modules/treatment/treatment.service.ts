import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Treatment } from '@/database/schemas/treatment.schema';

@Injectable()
export class TreatmentService {
  constructor(
    @InjectModel('Treatment') private treatmentModel: Model<Treatment>,
  ) {}

  async findAll(): Promise<Treatment[]> {
    return this.treatmentModel.find().exec();
  }

  async findByCategory(category: string): Promise<Treatment[]> {
    return this.treatmentModel.find({ category }).exec();
  }

  async findBySlug(slug: string): Promise<Treatment> {
    return this.treatmentModel.findOne({ slug }).exec();
  }

  async create(treatment: Partial<Treatment>): Promise<Treatment> {
    const newTreatment = new this.treatmentModel(treatment);
    return newTreatment.save();
  }

  async update(slug: string, treatment: Partial<Treatment>): Promise<Treatment> {
    return this.treatmentModel.findOneAndUpdate({ slug }, treatment, { new: true }).exec();
  }

  async delete(slug: string): Promise<any> {
    return this.treatmentModel.findOneAndDelete({ slug }).exec();
  }
}
