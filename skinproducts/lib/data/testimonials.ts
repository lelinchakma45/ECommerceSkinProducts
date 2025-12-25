export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Stephen Smith',
    role: 'Team Leader',
    rating: 5,
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto sint eligendi possimus perspiciatis asperiores reiciendis hic amet alias aut quaerat maiores blanditiis.',
    image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Marketing Manager',
    rating: 5,
    text: 'Amazing products! My skin has never looked better. The quality is outstanding and delivery was super fast. Highly recommend to everyone!',
    image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
  },
  {
    id: 3,
    name: 'Michael Brown',
    role: 'CEO',
    rating: 5,
    text: 'Great selection of products. Customer service was very helpful in choosing the right products for my skin type. Will definitely order again!',
    image: '/testimonial/f7a3d33db4f923bbefb3ddbd13b7d2ef1ba16e0e.jpg',
  },
];
