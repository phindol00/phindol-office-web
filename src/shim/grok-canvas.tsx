/**
 * "grok/canvas" 런타임 대체 구현 (shim).
 * 원본 PhindolOffice.tsx 는 Grok Bot 캔버스 런타임에서 가져오는 Page · Section · Table · Rows · Button · useGrokTheme 와
 * React 훅을 import 합니다. 정적 사이트에서는 그 import 를 build.mjs 의 alias 로 이 파일에 연결해
 * 같은 모양·같은 동작이 되도록 최소한으로 구현했어요.
 */
import React from "react";

export const { useState, useEffect, useReducer, useRef } = React;
export type ReactNode = React.ReactNode;

const FONT = '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", "Segoe UI", Roboto, sans-serif';
const theme = {
  font: { family: FONT, mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' },
  text: { primary: "#222", secondary: "#666", tertiary: "#999" },
  weight: { semibold: 600, medium: 500 },
  border: { default: "#ddd" },
  radius: { lg: 12 },
};
export const useGrokTheme = () => theme;

/** 캔버스 Page: 제목은 화면에 그리지 않고 브라우저 탭 제목만 정하고, 본문은 전체 폭으로 그려요. */
export const Page = (p: { title?: string; summary?: string; width?: string; lang?: string; children?: ReactNode }) => (
  <main className="pbw-page" lang={p.lang ?? "ko"} style={{ fontFamily: FONT }}>
    {p.children}
  </main>
);
export const Section = (p: { heading?: string; children?: ReactNode }) => <section>{p.children}</section>;
export const Table = (p: { columns: string[]; rows: string[][] }) => (
  <table style={{ fontSize: 12, fontFamily: FONT }}>
    <tbody>
      <tr>{p.columns.map((c: string) => <th key={c}>{c}</th>)}</tr>
      {p.rows.map((r: string[], i: number) => <tr key={i}>{r.map((c: string, j: number) => <td key={j}>{c}</td>)}</tr>)}
    </tbody>
  </table>
);
export const Rows = (p: { rows: { lead: string; title: string }[] }) => (
  <div style={{ fontSize: 12, fontFamily: FONT }}>{p.rows.map((r, i: number) => <div key={i}>{r.lead} · {r.title}</div>)}</div>
);
export const Button = (p: { label?: string; onClick?: () => void }) => <button onClick={p.onClick}>{p.label}</button>;
