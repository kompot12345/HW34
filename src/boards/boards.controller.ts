import { Controller, Get, Post, Body } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('Boards')
@Controller('boards')
export class BoardsController {
  constructor(private prisma: PrismaService) {}
  @Post()
  create(@Body() dto: CreateBoardDto) { return this.prisma.board.create({ data: dto }); }
  @Get()
  findAll() { return this.prisma.board.findMany({ include: { user: true } }); }
}
