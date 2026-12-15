import type { ReactNode } from "react";

export function Page({
  kicker,
  title,
  lede,
  children,
  tone = "night",
}: {
  kicker: string;
  title: string;
  lede: string;
  children: ReactNode;
  tone?: "night" | "day";
}) {
  return (
    <article className="page">
      <header className={`page-head ${tone}`}>
        <div className="frame">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
        </div>
      </header>
      {children}
    </article>
  );
}
