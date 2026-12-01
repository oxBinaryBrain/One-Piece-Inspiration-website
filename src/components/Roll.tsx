export function Roll({ children }: { children: React.ReactNode }) {
  return (
    <span className="roll">
      <span className="roll__inner">
        <span className="roll__face">{children}</span>
        <span className="roll__face" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}
