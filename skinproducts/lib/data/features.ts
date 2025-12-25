export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: 'mdi:truck-outline',
    title: 'Free Shipping',
    description: 'You get your items delivered without any extra cost',
  },
  {
    icon: 'mdi:microphone',
    title: 'Great Support 24/7',
    description: 'Our customer support team is available around the clock',
  },
  {
    icon: 'mdi:shield-check-outline',
    title: 'Secure Payment',
    description: 'Buy confidently, as our payment is securely',
  },
  {
    icon: 'mdi:keyboard-return',
    title: 'Return Available',
    description: 'Making it easy to return any items if you\'re not satisfied.',
  },
];
