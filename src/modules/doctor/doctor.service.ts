import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doctor } from '@/database/schemas/doctor.schema';

@Injectable()
export class DoctorService {
  constructor(
    @InjectModel('Doctor') private doctorModel: Model<Doctor>,
  ) {}

  async findAll(): Promise<Doctor[]> {
    return this.doctorModel.find().exec();
  }

  async findBySpecialty(specialty: string): Promise<Doctor[]> {
    return this.doctorModel.find({ specialty }).exec();
  }

  async findBySlug(slug: string): Promise<Doctor> {
    return this.doctorModel.findOne({ slug }).exec();
  }

  async create(doctor: Partial<Doctor>): Promise<Doctor> {
    const newDoctor = new this.doctorModel(doctor);
    return newDoctor.save();
  }

  async update(slug: string, doctor: Partial<Doctor>): Promise<Doctor> {
    return this.doctorModel.findOneAndUpdate({ slug }, doctor, { new: true }).exec();
  }

  async delete(slug: string): Promise<any> {
    return this.doctorModel.findOneAndDelete({ slug }).exec();
  }
}
