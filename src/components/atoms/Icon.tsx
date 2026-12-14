import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

export const Icon = ({ icon, size = 20 }: { icon: IconSvgElement; size?: number }) => (
  <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} aria-hidden />
);
