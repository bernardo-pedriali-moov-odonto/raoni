import { useId, useState } from "react";
import { Navigation } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { navigateTabs } from "@/lib/tabNavigation";
import { useLocale } from "@/i18n/useLocale";
import { microcopy } from "@/i18n/translations";

const address = encodeURIComponent(siteConfig.address.mapsQuery);
export function LocationView() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const { locale } = useLocale();
  const labels = microcopy[locale];
  const tabs = labels.locationTabs;
  const titles = labels.locationTitles;
  const reference = labels.locationReference;
  const directions = labels.directions;
  return (
    <div className="flex flex-1 flex-col border-t border-[#D6C7B7]">
      <div role="tablist" aria-label={labels.locationLabel} className="grid grid-cols-2 gap-1 bg-[#F3ECE4] p-2">
        {tabs.map((label, index) => (
          <button key={label} id={`${id}-tab-${index}`} type="button" role="tab" aria-controls={`${id}-panel-${index}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={event => navigateTabs(event, index, tabs.length, setSelected)} className={`min-h-12 rounded-lg px-2 text-[10px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8C735B] ${selected === index ? "bg-[#8C735B] text-[#FAF8F5]" : "text-[#5C4E42] hover:bg-[#E8DDD1]"}`}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel-0`} aria-labelledby={`${id}-tab-0`} hidden={selected !== 0} className="flex-1">
        {selected === 0 && <iframe title={titles[0]} src={siteConfig.address.streetViewEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allow="accelerometer; gyroscope" allowFullScreen className="aspect-[4/3] w-full border-0 bg-[#E8DDD1]" />}
        <p className="px-5 py-4 text-center text-[10px] leading-relaxed text-[#5C4E42]">{reference}</p>
      </div>
      <div role="tabpanel" id={`${id}-panel-1`} aria-labelledby={`${id}-tab-1`} hidden={selected !== 1} className="min-h-[300px] flex-1">
        {selected === 1 && <iframe title={titles[1]} src={`https://www.google.com/maps?q=${address}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[350px] w-full border-0" />}
      </div>
      <a href={`https://www.google.com/maps/dir/?api=1&destination=${address}`} target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-center gap-3 bg-[#8C735B] px-4 text-[9px] font-semibold uppercase tracking-[.12em] text-[#FAF8F5] transition-colors hover:bg-[#755E49]"><Navigation size={15} aria-hidden="true" />{directions}</a>
    </div>
  );
}
