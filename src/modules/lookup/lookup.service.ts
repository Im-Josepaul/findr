import { Injectable } from '@nestjs/common';
import { LookupRepository } from './lookup.repository';

@Injectable()
export class LookupService {
  constructor(private readonly lookupRepository: LookupRepository) {}

  async getCategories() {
    const result = await this.lookupRepository.getCategories();
    return result;
  }
}
