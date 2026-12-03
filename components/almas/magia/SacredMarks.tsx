export function StarDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-25" />
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="opacity-80">
        <path
          d="M12 2.5l2.2 7.3L21.5 12l-7.3 2.2L12 21.5l-2.2-7.3L2.5 12l7.3-2.2L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-px w-10 bg-current opacity-25" />
    </div>
  );
}

export function CompassStar({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
      <path d="M24 5v38M5 24h38M10.5 10.5l27 27M37.5 10.5l-27 27" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      <path d="M24 11l3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function SeedOfLife({className = ''}: {className?: string}) {
  const centers = [0, 60, 120, 180, 240, 300].map((angle) => {
    const radians = (angle * Math.PI) / 180;
    return {cx: 50 + 16 * Math.cos(radians), cy: 50 + 16 * Math.sin(radians)};
  });
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <circle cx="50" cy="50" r="16" stroke="currentColor" strokeWidth="0.8" />
      {centers.map((center, index) => (
        <circle key={index} cx={center.cx} cy={center.cy} r="16" stroke="currentColor" strokeWidth="0.8" />
      ))}
    </svg>
  );
}

export function ModuleIcon({id, className = ''}: {id: number; className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === 1 && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v16M4 12h16" />
        </>
      )}
      {id === 2 && (
        <>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
          <path d="M9 12l2 2 4-4" />
        </>
      )}
      {id === 3 && (
        <>
          <path d="M5 19c3-6 5-9 7-9s4 3 7 9" />
          <circle cx="12" cy="6" r="1.4" />
        </>
      )}
      {id === 4 && (
        <>
          <path d="M12 3c3 3.5 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5.5 5-9Z" />
          <path d="M12 13v5" />
        </>
      )}
      {id === 5 && (
        <>
          <path d="M12 4a8 8 0 1 0 8 8" />
          <path d="M12 8a4 4 0 1 0 4 4" />
          <circle cx="12" cy="12" r="1" />
        </>
      )}
      {id === 6 && (
        <>
          <circle cx="9" cy="12" r="4" />
          <circle cx="15" cy="12" r="4" />
        </>
      )}
      {id === 7 && (
        <>
          <path d="M4 19l8-9 5 5 3-4" />
          <path d="M4 19h16" />
        </>
      )}
      {id === 8 && (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
        </>
      )}
    </svg>
  );
}

export function StepIcon({id, className = ''}: {id: number; className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {id === 1 && (
        <>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4 3v-3H6.5A2.5 2.5 0 0 1 4 13.5v-7Z" />
          <path d="M8.5 7.5h7M8.5 10h4" />
        </>
      )}
      {id === 2 && (
        <>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="M4.5 7.5 12 13l7.5-5.5" />
        </>
      )}
      {id === 3 && (
        <>
          <rect x="3" y="6" width="12" height="12" rx="2.5" />
          <path d="M15 10.5l5-3v9l-5-3" />
        </>
      )}
    </svg>
  );
}

export function StatusIcon({kind, className = ''}: {kind: 'declined' | 'pending' | 'notfound'; className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'declined' && (
        <>
          <path d="M12 3.5 21 19.5H3L12 3.5Z" />
          <path d="M12 9v4.5" />
          <circle cx="12" cy="16.6" r="0.9" />
        </>
      )}
      {kind === 'pending' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </>
      )}
      {kind === 'notfound' && (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.2 15.2 20.5 20.5" />
          <path d="M10.5 7.8v3" />
          <circle cx="10.5" cy="13.6" r="0.7" />
        </>
      )}
    </svg>
  );
}
