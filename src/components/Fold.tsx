import type { ReactNode } from "react";

export function Fold({
  title,
  children,
  open = false,
  id,
  className,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <details className={`fold ${className ?? ""}`} id={id} {...(open ? { open: true } : {})}>
      <summary>{title}</summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
