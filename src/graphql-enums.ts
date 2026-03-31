import { registerEnumType } from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from './generated/enums';

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
});
