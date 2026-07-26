import { Injectable } from '@nestjs/common';
import { LookupRepository } from './lookup.repository';

@Injectable()
export class LookupService {
  constructor(private readonly lookupRepository: LookupRepository) {}

  getCategories() {
    return this.lookupRepository.getCategories();
  }
}
