import { Injectable, NotFoundException } from '@nestjs/common';
import { LookupRepository } from './lookup.repository';
import {
  GetCategoriesInput,
  GetListingsInput,
} from './types/lookup.api.schema';

@Injectable()
export class LookupService {
  constructor(private readonly lookupRepository: LookupRepository) {}

  async getCategories(input?: GetCategoriesInput) {
    const result = await this.lookupRepository.getCategories(input);
    if (!result.length) {
      throw new NotFoundException('Categories not found!');
    }
    return result;
  }

  async getListings(input?: GetListingsInput) {
    const result = await this.lookupRepository.getListings(input);
    if (!result.length) {
      throw new NotFoundException('Listings not found!');
    }
    return result;
  }
}
