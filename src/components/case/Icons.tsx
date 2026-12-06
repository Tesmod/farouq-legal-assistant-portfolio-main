import type { SVGProps } from "react";
import type { IconName } from "@/content/siteContent";

/**
 * Original icon family: 24×24 grid, 1.5px stroke, square caps,
 * each carrying the folded top-right corner motif.
 */
const paths: Record<IconName, React.ReactNode> = {
  calendar: (<><path d="M3 5h14l4 4v12H3z" /><path d="M17 5v4h4" /><line x1="3" y1="10" x2="15" y2="10" /><line x1="7" y1="2.5" x2="7" y2="6.5" /><line x1="13" y1="2.5" x2="13" y2="6.5" /><rect x="7" y="13.5" width="4" height="4" /></>),
  document: (<><path d="M5 2.5h10l4 4v15H5z" /><path d="M15 2.5v4h4" /><line x1="8" y1="11" x2="16" y2="11" /><line x1="8" y1="14.5" x2="16" y2="14.5" /><line x1="8" y1="18" x2="12.5" y2="18" /></>),
  folder: (<><path d="M2.5 5h7l2 2.5h6.5l3.5 3.5v9.5H2.5z" /><path d="M18 7.5V11h3.5" /><line x1="2.5" y1="11" x2="15" y2="11" /></>),
  clock: (<><path d="M12 3a9 9 0 1 0 9 9" /><path d="M16 3.6V8h4.4" /><polyline points="12 7.5 12 12 15.5 14" /></>),
  envelope: (<><path d="M2.5 5.5h15l4 4v9h-19z" /><path d="M17.5 5.5v4h4" /><polyline points="2.5 6 11 13 17 8.5" /></>),
  shield: (<><path d="M12 2.5l5 1.6 3.5 3.4V12c0 4.8-3.6 8.2-8.5 9.5C7.1 20.2 3.5 16.8 3.5 12V4.6z" /><path d="M17 4.1V7.5h3.5" /><polyline points="8.5 12 11 14.5 15.5 10" /></>),
  scales: (<><line x1="12" y1="3" x2="12" y2="21" /><line x1="4" y1="7" x2="20" y2="5" /><path d="M3 11h6v4H3z" /><path d="M15 9h4.5l1.5 1.5V13h-6z" /><line x1="8" y1="21" x2="16" y2="21" /></>),
  globe: (<><path d="M12 3a9 9 0 1 0 9 9" /><path d="M16 3.6V8h4.4" /><path d="M3 12h18" /><path d="M12 3c-2.6 2.6-3.8 5.6-3.8 9s1.2 6.4 3.8 9c2.6-2.6 3.8-5.6 3.8-9" /></>),
  seal: (<><path d="M12 2.5l2.4 1.7h3.1l1 2.9 2.5 1.8-.9 2.9.9 2.9-2.5 1.8-1 2.9h-3.1L12 21.5l-2.4-1.7H6.5l-1-2.9L3 15.1l.9-2.9L3 9.3l2.5-1.8 1-2.9h3.1z" /><polyline points="8.5 12 11 14.5 15.5 9.5" /></>),
  quote: (<><path d="M3 6h6.5L11 7.5V13l-4 5H5l2-5H3z" /><path d="M13 6h6.5L21 7.5V13l-4 5h-2l2-5h-4z" /></>),
  arrow: (<><line x1="3" y1="12" x2="20" y2="12" /><polyline points="14 6 20 12 14 18" /></>),
  download: (<><line x1="12" y1="3" x2="12" y2="15" /><polyline points="7 10 12 15 17 10" /><path d="M3 15v6h14l4-4v-2" /></>),
  external: (<><path d="M10 4H3v17h17v-7" /><line x1="11" y1="13" x2="21" y2="3" /><polyline points="14 3 21 3 21 10" /></>),
};

export function Icon({ name, className = "", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={1.5}
      strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" className={`draw-icon shrink-0 ${className}`} {...rest}>
      {paths[name]}
    </svg>
  );
}
