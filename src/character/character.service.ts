import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CharacterService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(search?: string) {
    return this.prisma.character.findMany({
      where: search
        ? {
            name: {
              contains: search,
              // mode: 'insensitive',
            },
          }
        : undefined,
    });
  }
}
