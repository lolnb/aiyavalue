import type { CSSProperties, ReactNode } from "react";
export { useState } from "react";

type Content = { children?: ReactNode; style?: CSSProperties };

export function useHostTheme() {
  return {
    text: { primary: "var(--ink)" },
    stroke: { secondary: "var(--line)", tertiary: "var(--line)" },
    bg: { elevated: "var(--surface)" },
    accent: { primary: "var(--accent)" },
  };
}

export function Stack({ children, gap, style }: Content & { gap?: number }) {
  return <div className="stack" style={{ gap, ...style }}>{children}</div>;
}

export function Row({ children, gap, wrap, style }: Content & { gap?: number; wrap?: boolean }) {
  return <div className="row" style={{ gap, flexWrap: wrap ? "wrap" : "nowrap", ...style }}>{children}</div>;
}

export function H1({ children }: Content) {
  return <h1>{children}</h1>;
}

export function H2({ children }: Content) {
  return <h2>{children}</h2>;
}

export function Text({ children, as: Tag = "p", tone, size, weight, style }: Content & { as?: "p" | "span"; tone?: string; size?: string; weight?: string }) {
  return <Tag className="text" data-tone={tone} data-size={size} data-weight={weight} style={style}>{children}</Tag>;
}

export function Divider() {
  return <hr />;
}

export function Link({ children, href }: Content & { href: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function Select({ value, onChange, options }: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return <span className="select-field">
    <select value={value} onChange={event => onChange(event.target.value)}>
      {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  </span>;
}

export function Table({ headers, rows, columnAlign }: {
  headers: ReactNode[];
  rows: ReactNode[][];
  columnAlign?: ("left" | "right" | "center")[];
}) {
  return <div className="table-scroll" tabIndex={0} role="region" aria-label="明细表">
    <table>
      <thead><tr>{headers.map((item, index) => <th scope="col" key={index} style={{ textAlign: columnAlign?.[index] }}>{item}</th>)}</tr></thead>
      <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((item, index) => index === 0
        ? <th scope="row" key={index} style={{ textAlign: columnAlign?.[index] }}>{item}</th>
        : <td key={index} style={{ textAlign: columnAlign?.[index] }}>{item}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}
