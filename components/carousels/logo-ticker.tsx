import Image from "next/image"

interface LogoTickerProps {
  logos: Array<{ name: string; src?: string }>
}

export function LogoTicker({ logos }: LogoTickerProps) {
  // Duplicate logos for seamless loop
  const allLogos = [...logos, ...logos]

  return (
    <div className="logo-ticker overflow-hidden focus-visible:outline-2 focus-visible:outline-brand" tabIndex={0} role="region" aria-label="University and industry partners">
      {/* The trailing gap makes each duplicated half exactly the same width. */}
      <div className="flex w-max animate-scroll gap-8 pr-8 items-center">
        {allLogos.map((logo, i) => (
          <div
            key={i}
            aria-hidden={i >= logos.length ? true : undefined}
            className="flex-shrink-0 transition-all duration-300"
          >
            {logo.src ? (
              <div className="glass-card dark:liquid-glass rounded-xl p-4 min-w-[140px] flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={120}
                  height={40}
                  sizes="120px"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-xs text-muted-brand font-medium text-center whitespace-nowrap">
                  {logo.name}
                </span>
              </div>
            ) : (
              <div className="glass-card dark:liquid-glass rounded-xl p-4 min-w-[140px] flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow">
                <div className="h-10 flex items-center justify-center">
                  <span className="text-sm text-muted-brand font-medium whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
