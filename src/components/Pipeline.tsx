import { Fragment } from "react";

/** The parts of a system in the order a request passes through them, with a light travelling along. */
export function Pipeline({ parts, label }: { parts: { name: string; does: string; check?: boolean }[]; label: string }) {
  return (
    <ol aria-label={label} className="flex flex-col lg:flex-row lg:items-stretch">
      {parts.map((part, i) => (
        <Fragment key={part.name}>
          {i ? (
            <li aria-hidden className="relative ml-6 h-6 w-px shrink-0 bg-rule lg:mt-7 lg:ml-0 lg:h-px lg:w-5 xl:w-8">
              <span className="pulse absolute -mt-[2.5px] -ml-[2.5px] h-1.5 w-1.5 rounded-full bg-signal max-lg:left-0! lg:top-0!" style={{ "--i": i - 1 } as React.CSSProperties} />
            </li>
          ) : null}
          <li className={`min-w-0 flex-1 rounded-xl border bg-surface px-4 py-3.5 ${part.check ? "border-clay" : "border-rule"}`}>
            <p className={`font-medium ${part.check ? "text-clay" : ""}`}>{part.name}</p>
            <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{part.does}</p>
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
