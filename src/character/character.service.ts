import { Injectable } from '@nestjs/common';
import { Prisma } from '../generated/client';
import type { CharacterFilterInput } from './dto/character-filter.input';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CharacterService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(filters?: CharacterFilterInput) {
    const where: Prisma.CharacterWhereInput = {
      ...(filters?.status ? { status: filters.status } : {}),
      ...(filters?.gender ? { gender: filters.gender } : {}),
      ...(filters?.search
        ? {
            OR: [
              {
                name: {
                  contains: filters.search,
                },
              },
              {
                description: {
                  contains: filters.search,
                },
              },
            ],
          }
        : {}),
    };

    return this.prisma.character.findMany({
      where,
      orderBy: {
        name: 'asc',
      },
    });
  }
}
