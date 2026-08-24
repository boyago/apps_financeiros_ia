import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../types/finance';
import { colors } from '../theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const categoryMeta: Record<
  Category,
  { icon: IconName; color: string; background: string }
> = {
  Salário: { icon: 'wallet-outline', color: colors.income, background: colors.incomeSoft },
  Alimentação: { icon: 'restaurant-outline', color: '#E8873A', background: '#FFF3E8' },
  Transporte: { icon: 'car-outline', color: '#5685D8', background: '#ECF2FC' },
  Moradia: { icon: 'home-outline', color: '#8B6BD8', background: '#F2EDFC' },
  Lazer: { icon: 'game-controller-outline', color: '#E0649C', background: '#FCEEF4' },
  Saúde: { icon: 'medkit-outline', color: '#E85757', background: '#FCEDED' },
  Educação: { icon: 'school-outline', color: '#2B96A8', background: '#E9F6F8' },
  Outros: { icon: 'grid-outline', color: colors.muted, background: colors.primarySoft },
};
