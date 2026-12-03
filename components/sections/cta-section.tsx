import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface CTASectionProps {
  title: string
  description?: string
  buttonText: string
  buttonHref: string
  variant?: "primary" | "dark"
}

export function CTASection({
  title,
  description,
  buttonText,
  buttonHref,
  variant = "primary",
}: CTASectionProps) {
  const isPrimary = variant === "primary"

  return (
    <section className={`py-16 md:py-20 ${isPrimary ? "bg-alt border-y border-border-custom" : "bg-[#1A1A1A]"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-3xl">
          <h2 className={`text-3xl sm:text-4xl ${isPrimary ? "text-dark" : "text-white"}`}>{title}</h2>
          {description && (
            <p className={`text-lg mt-4 ${isPrimary ? "text-muted-brand" : "text-gray-300"}`}>{description}</p>
          )}
        </div>
        <Link
          href={buttonHref}
          className="inline-flex shrink-0 self-start md:self-auto items-center gap-2 px-8 py-3 font-semibold bg-brand text-[#20211F] hover:bg-brand-dark transition-colors"
        >
          {buttonText}
          <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  )
}
