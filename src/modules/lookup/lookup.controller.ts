import { Query, Controller, Get } from '@nestjs/common';
import { success } from '@middlewares/index';
import { LookupService } from './lookup.service';
import { type GetCategoriesInput } from './types/lookup.api.schema'

@Controller('lookup')
export class LookupController {
  constructor(private readonly lookupService: LookupService) {}

  @Get('categories')
  async getCategories(@Query() input?: GetCategoriesInput) {
    return success(await this.lookupService.getCategories(input));
  }
}
