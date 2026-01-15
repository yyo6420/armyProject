import { Controller, Get } from '@nestjs/common';

@Controller('shifts')
export class ShiftsController {
  @Get()
  shiftsWelcome(): string {
    return 'Welcome to shifts module';
  }
}
