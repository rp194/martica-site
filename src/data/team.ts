import type { TeamMember } from '../types/proposal';

export const HERO_META = [
  { label: 'نام طرح / عنوان کاری', value: 'پلتفرم ارتباطات ماتریکا', ltr: false },
  { label: 'تیم اجرا', value: 'Matrica', ltr: true },
  { label: 'شعار محصول', value: 'Everything, Connected.', ltr: true },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'زهرا',
    specialty: 'Agile Delivery Management (ADM) · Product Research & QA Support',
  },
  {
    name: 'زهره',
    specialty: 'Developer',
  },
  {
    name: 'رضا',
    specialty: 'Developer',
  },
  {
    name: 'امین',
    specialty: 'UI/UX Designer',
  },
  {
    name: 'علی',
    specialty: 'Product Owner (PO) & Solution Architect',
  },
];
