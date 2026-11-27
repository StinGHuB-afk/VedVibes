import type React from 'react';
import { NoiseBackground } from '@/components/ui/noise-background';
import { cn } from '@/lib/utils';

export interface PrimaryCtaProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  containerClassName?: string;
  id?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  'aria-label'?: string;
  style?: React.CSSProperties;
  fullWidth?: boolean;
}

export const PrimaryCta = ({
  children,
  href,
  onClick,
  type = 'button',
  className,
  containerClassName,
  id,
  target,
  rel,
  disabled,
  style,
  fullWidth = false,
  ...props
}: PrimaryCtaProps) => {
  const innerClass = cn(
    'relative z-10 inline-flex items-center justify-center gap-2 h-[42px] px-6 font-sans text-[13px] font-semibold tracking-[0.05em] uppercase text-[#E8D2B5] bg-[#590907] hover:bg-[#430605] active:bg-[#340B0A] rounded-[1px] transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#1C1917] focus-visible:ring-offset-1 focus-visible:ring-offset-[#E8D2B5] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer no-underline whitespace-nowrap box-border',
    fullWidth && 'w-full',
    className
  );

  const content = href ? (
    <a
      href={href}
      onClick={onClick}
      id={id}
      target={target}
      rel={rel}
      className={innerClass}
      style={style}
      {...props}
    >
      {children}
    </a>
  ) : (
    <button
      type={type}
      onClick={onClick}
      id={id}
      disabled={disabled}
      className={innerClass}
      style={style}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <NoiseBackground
      gradientColors={['rgb(89, 9, 7)', 'rgb(122, 22, 18)', 'rgb(52, 11, 10)']}
      noiseIntensity={0.18}
      speed={0.08}
      backdropBlur={false}
      containerClassName={cn(
        'inline-flex items-center h-[46px] p-[2px] rounded-[2px] border border-[rgba(28,25,23,0.32)] bg-[#590907] shadow-none box-border',
        fullWidth ? 'w-full block' : 'w-fit',
        containerClassName
      )}
    >
      {content}
    </NoiseBackground>
  );
};
