import { Controller, Get } from '@nestjs/common';
import { LookupService } from './lookup.service';
import { success } from '@middlewares/index';

@Controller('lookup')
export class LookupController {
  constructor(private readonly lookupService: LookupService) {}

  @Get('categories')
  async getCategories() {
    return success(await this.lookupService.getCategories());
  }
}
