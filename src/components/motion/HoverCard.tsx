import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  href?: string;
}

export default function HoverCard({ children, className, href }: Props) {
  const reduce = useReducedMotion();
  const hover = reduce ? undefined : { scale: 1.02, y: -4 };
  const Tag: any = href ? motion.a : motion.div;
  return (
    <Tag
      href={href}
      className={className}
      whileHover={hover}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {children}
    </Tag>
  );
}
