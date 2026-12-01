import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/Navbar";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090909] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <p className="max-w-sm text-sm text-[#A1A1AA] leading-relaxed">
              {siteConfig.brand.description}
            </p>
            {siteConfig.demo.isDemo ? (
              <p className="inline-block border border-white/10 bg-[#151515] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">
                {siteConfig.demo.conceptLabel} · Built by{" "}
                <span className="text-[#FF6B24] font-bold">
                  {siteConfig.demo.studioBrand}
                </span>
              </p>
            ) : null}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#FF6B24]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Floor Timings &amp; Contact (Demo)
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#A1A1AA]">
              {siteConfig.contact.openingHours.map((slot) => (
                <li key={slot.days} className="flex justify-between gap-4">
                  <span>{slot.days}</span>
                  <span className="text-white font-medium">{slot.hours}</span>
                </li>
              ))}
              <li className="pt-2 text-xs text-[#A1A1AA]">
                Phone: {siteConfig.contact.phoneDisplay}
              </li>
              <li className="text-xs text-[#A1A1AA]">
                Email: {siteConfig.contact.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A1A1AA]">
          <p>
            &copy; 2026 {siteConfig.brand.name}. Commercial
            Gym Website Concept ({siteConfig.demo.studioBrand} Demo 01).
          </p>
          <p>{siteConfig.demo.noticeText}</p>
        </div>
      </div>
    </footer>
  );
}
