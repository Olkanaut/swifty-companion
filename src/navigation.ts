import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { User } from './types';

export type RootStackParamList = {
  Search: undefined;
  Profile: { user: User };
};

export type ScreenProps<Name extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  Name
>;
