import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign } from './entities/campaign.entity';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

@Injectable()
export class CampaignsService {
  constructor(
    @InjectRepository(Campaign)
    private readonly repo: Repository<Campaign>,
  ) {}

  async create(dto: CreateCampaignDto): Promise<Campaign> {
    const campaign = this.repo.create({
      ...dto,
      raised: 0,
      donors: 0,
      daysLeft: dto.daysLeft || 30,
    });

    return this.repo.save(campaign);
  }

  async findAll(): Promise<Campaign[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Campaign> {
    const campaign = await this.repo.findOneBy({ id });
    if (!campaign) throw new NotFoundException(`Campaign #${id} not found`);
    return campaign;
  }

  async update(id: number, dto: UpdateCampaignDto): Promise<Campaign> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.repo.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Campaign #${id} not found`);
  }
}
