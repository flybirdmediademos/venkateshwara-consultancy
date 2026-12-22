import React from 'react';
import {
  ArrowLeftRight,
  Briefcase,
  Building2,
  Car,
  FileSpreadsheet,
  GraduationCap,
  Home,
  House,
  KeyRound,
  Landmark,
  Map,
  RefreshCcw,
  Repeat,
  Sprout,
  Stethoscope,
  Wallet,
} from 'lucide-react';
import type { LoanService } from '../data/loans';

const ICON_MAP: Record<LoanService['iconName'], React.ComponentType<{ className?: string }>> = {
  Home,
  Building2,
  Wallet,
  Briefcase,
  ArrowLeftRight,
  RefreshCcw,
  Car,
  Repeat,
  Sprout,
  GraduationCap,
  Map,
  FileSpreadsheet,
  Landmark,
  House,
  Stethoscope,
  KeyRound,
};

export const LoanIcon: React.FC<{ name: LoanService['iconName']; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  const Icon = ICON_MAP[name] || Landmark;
  return <Icon className={className} aria-hidden="true" />;
};
