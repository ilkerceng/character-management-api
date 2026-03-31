import { Args, Field, ObjectType, Query, Resolver } from '@nestjs/graphql';
import {
  CharacterFilterInput,
  CharacterGender,
  CharacterStatus,
} from './dto/character-filter.input';
import type {
  CharacterGender as CharacterGenderValue,
  CharacterStatus as CharacterStatusValue,
} from '../generated/enums';
import { CharacterService } from './character.service';

@ObjectType('Character')
class CharacterType {
  @Field()
  id: string;

  @Field()
  image: string;

  @Field()
  name: string;

  @Field(() => CharacterStatus)
  status: CharacterStatusValue;

  @Field(() => CharacterGender)
  gender: CharacterGenderValue;

  @Field()
  description: string;
}

@Resolver()
export class CharacterResolver {
  constructor(private readonly characterService: CharacterService) {}

  @Query(() => [CharacterType])
  characters(
    @Args('filter', { type: () => CharacterFilterInput, nullable: true })
    filter?: CharacterFilterInput,
  ) {
    return this.characterService.findAll(filter);
  }
}
