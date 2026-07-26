import { Module } from '@nestjs/common';
import { 
  LookupController, 
  LookupService,
  LookupRepository
} from './index';

@Module({
  controllers: [LookupController],
  providers: [LookupService, LookupRepository],
})
export class LookupModule {}
