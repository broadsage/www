import * as React from 'react';
import { ExternalLink } from 'lucide-react';
import { cn } from './lib/utils';

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
}

export const TextLink = React.forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ className, external, children, ...props }, ref) => (
    <a
      ref={ref}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center gap-1 text-sm font-medium text-[#E11D48] hover:text-[#BE123C] underline-offset-4 hover:underline transition-colors',
        className,
      )}
      {...props}
    >
      {children}
      {external && <ExternalLink className="h-3.5 w-3.5" />}
    </a>
  ),
);
TextLink.displayName = 'TextLink';
