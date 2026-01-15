import { Controller, Get } from '@nestjs/common';

@Controller('assignments')
export class AssignmentsController {
  @Get()
  assignmentsWelcome(): string {
    return 'Welcome to assignments module';
  }
}
