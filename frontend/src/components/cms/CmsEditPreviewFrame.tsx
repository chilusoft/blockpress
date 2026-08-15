import type { MouseEvent, ReactNode } from 'react';

type CmsEditPreviewFrameProps = {
  children: ReactNode;
  className?: string;
};

/** Keeps in-preview navigation from leaving the CMS live editor. */
export default function CmsEditPreviewFrame({ children, className = '' }: CmsEditPreviewFrameProps) {
  const blockLinkNavigation = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest('a[href]');
    if (!anchor) return;

    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div
      className={`cms-live-preview relative min-h-[70vh] overflow-auto bg-[#eef2f6] ${className}`.trim()}
      onClickCapture={blockLinkNavigation}
      onAuxClickCapture={blockLinkNavigation}
    >
      {children}
    </div>
  );
}
