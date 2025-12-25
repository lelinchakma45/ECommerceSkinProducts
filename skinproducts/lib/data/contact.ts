export interface ContactDetail {
  icon: string;
  title: string;
  details: string[];
}

export const contactDetails: ContactDetail[] = [
  {
    icon: 'hugeicons:call',
    title: 'Phone Number',
    details: ['(229) 555-0109', '(229) 555-0109'],
  },
  {
    icon: 'hugeicons:location-01',
    title: 'Address',
    details: ['2118 Thornridge Cir. Syracuse,', 'Connecticut'],
  },
  {
    icon: 'hugeicons:mail-01',
    title: 'Email',
    details: ['admin@gmail.com', 'contact@gmail.com'],
  },
];
