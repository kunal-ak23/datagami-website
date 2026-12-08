const logoMask = {
  maskImage: "url('/images/logo/datagami-footer-font.png')",
  maskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskImage: "url('/images/logo/datagami-footer-font.png')",
  WebkitMaskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
}

export function HeaderBrand() {
  return (
    <span className="flex w-[180px] shrink-0 flex-col items-center font-sans sm:w-[200px]">
      {/* Preserve the PNG artwork, use exact brand colours and separate the wordmark by 8px. */}
      <span role="img" aria-label="Datagami" className="relative block aspect-[9/2] w-[calc(100%-8px)] self-start">
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{ ...logoMask, backgroundColor: "var(--color-brand)", clipPath: "inset(0 67% 0 0)" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-x-2"
          style={{ ...logoMask, backgroundColor: "var(--brand-dark)", clipPath: "inset(0 0 0 33%)" }}
        />
      </span>
      <span className="whitespace-nowrap text-[11px] font-medium leading-3 tracking-wide text-dark">
        Lead Digital Technology
      </span>
    </span>
  )
}
