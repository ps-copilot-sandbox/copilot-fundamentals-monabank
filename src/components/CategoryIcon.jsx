import {
  ArrowLeftRight,
  BadgeDollarSign,
  Car,
  CircleDollarSign,
  HeartPulse,
  House,
  Plane,
  Receipt,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  Ticket,
  TramFront,
  UtensilsCrossed,
  Zap,
} from 'lucide-react';
import { getCategory } from '../data/categories.js';

const iconsByName = {
  ArrowLeftRight,
  BadgeDollarSign,
  Car,
  HeartPulse,
  House,
  Plane,
  Receipt,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  ShoppingBasket,
  Ticket,
  TramFront,
  UtensilsCrossed,
  Zap,
};

export default function CategoryIcon({ category, size = 'md' }) {
  const { color, icon } = getCategory(category);
  const Icon = iconsByName[icon] ?? CircleDollarSign;

  return (
    <span
      className={`category-icon ${size === 'sm' ? 'category-icon--sm' : ''}`}
      style={{ '--tone': color }}
      aria-hidden="true"
    >
      <Icon size={size === 'sm' ? 16 : 19} strokeWidth={1.9} />
    </span>
  );
}
