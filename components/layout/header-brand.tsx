import Image from "next/image"

export function HeaderBrand({ priority = false }: { priority?: boolean }) {
  return (
    <span className="flex w-[180px] shrink-0 flex-col items-center font-sans sm:w-[200px]">
      <span className="relative block w-full">
        <Image
          src="/images/logo/datagami-footer-font.png"
          alt="Datagami"
          width={1800}
          height={400}
          sizes="(min-width: 640px) 200px, 180px"
          className="h-auto w-full brightness-0 [clip-path:inset(0_0_0_33%)] dark:brightness-100"
          priority={priority}
        />
        {/* Keep the symbol separate from the wordmark filter, with stronger gold on white. */}
        <Image
          src="/images/logo/datagami-footer-font.png"
          alt=""
          aria-hidden="true"
          width={1800}
          height={400}
          sizes="(min-width: 640px) 200px, 180px"
          className="pointer-events-none absolute inset-0 h-auto w-full brightness-75 saturate-125 [clip-path:inset(0_67%_0_0)] dark:brightness-100 dark:saturate-100"
          priority={priority}
        />
      </span>
      <span className="whitespace-nowrap text-[11px] font-medium leading-3 tracking-wide text-dark">
        Lead Digital Technology
      </span>
    </span>
  )
}
