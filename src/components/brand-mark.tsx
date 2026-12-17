'use client';

import Image from 'next/image';

import { useProject } from '@/components/project-provider';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
  showName?: boolean;
}

const wideRatio = 1.4;

export const BrandMark = ({ className, showName = true }: BrandMarkProps) => {
  const { logo, name } = useProject();
  const hasName = showName && (logo?.showName ?? true);
  const isWideLogo = Boolean(logo && logo.width > logo.height * wideRatio);

  return (
    <span
      className={cn(
        'flex items-center gap-2.5 font-semibold tracking-tight',
        className,
      )}
    >
      {logo && (
        <Image
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={hasName ? '' : name}
          loading="eager"
          unoptimized={logo.isUploaded}
          className={cn(
            'h-8 w-auto max-w-40 shrink-0 object-contain object-left',
            isWideLogo && 'group-data-[collapsible=icon]:hidden',
          )}
        />
      )}
      {(!logo || isWideLogo) && (
        <span
          aria-hidden
          className={cn(
            'brand-surface brand-glow size-8 shrink-0 place-items-center rounded-[0.65rem] text-sm font-bold',
            logo ? 'hidden group-data-[collapsible=icon]:grid' : 'grid',
          )}
        >
          {name.trim().charAt(0).toUpperCase()}
        </span>
      )}
      {hasName && (
        <span className="truncate group-data-[collapsible=icon]:hidden">
          {name}
        </span>
      )}
    </span>
  );
};
