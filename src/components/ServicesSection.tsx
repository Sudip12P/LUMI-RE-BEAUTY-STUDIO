import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { salonConfig, type ServiceCategory } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceLabel: string) => void;
}

export function ServicesSection({ onSelectServiceForEnquiry }: ServicesSectionProps) {
  const { servicesSection } = salonConfig;
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);

  useEffect(() => {
    if (!selectedCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCategory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCategory]);

  const visibleCategories =
    activeFilter === 'all'
      ? servicesSection.categories
      : servicesSection.categories.filter((c) => c.id === activeFilter);

  const handleEnquireService = (categoryTitle: string, serviceName?: string) => {
    const label = serviceName ? `${categoryTitle} — ${serviceName}` : categoryTitle;
    setSelectedCategory(null);
    onSelectServiceForEnquiry(label);
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
            {servicesSection.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-5">
            {servicesSection.headline}
          </h2>
          <p className="text-base leading-relaxed text-[#49362F]/75">
            {servicesSection.subtitle}
          </p>
        </div>

        {/* Interactive Service Category Navigation Bar */}
        <div
          role="tablist"
          aria-label="Filter service categories"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#D8BFAE]/60"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 text-sm transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#49362F] text-[#FFFFFF] font-medium'
                : 'text-[#49362F]/75 hover:text-[#49362F] hover:bg-[#F5EEE8]'
            }`}
          >
            All Categories
          </button>
          {servicesSection.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 text-sm transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === cat.id
                  ? 'bg-[#49362F] text-[#FFFFFF] font-medium'
                  : 'text-[#49362F]/75 hover:text-[#49362F] hover:bg-[#F5EEE8]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Six Premium Service Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col bg-[#F5EEE8] border border-[#D8BFAE]/55 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(73,54,47,0.08)]"
            >
              {/* 4:3 Editorial Category Image */}
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SalonImage
                  src={category.image}
                  alt={category.title}
                  containerClassName="w-full h-full"
                  className={`${category.imageClassName || ''} group-hover:scale-[1.04]`}
                  fallbackTitle={category.title}
                />
              </div>

              {/* Card Body */}
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#A77B69] mb-2.5 tracking-wide">
                  <span className="font-serif tabular-nums text-[#C6A46A]">{category.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{category.services.length} Sample Treatments</span>
                </div>

                <h3 className="font-serif text-2xl text-[#49362F] font-medium mb-3">
                  {category.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#49362F]/75 mb-5">
                  {category.shortDescription}
                </p>

                {/* Preview of included treatments */}
                <ul className="space-y-2 border-t border-[#D8BFAE]/60 pt-4 mb-6 text-sm text-[#49362F]/85">
                  {category.services.map((service) => (
                    <li
                      key={service.name}
                      className="flex items-baseline justify-between gap-3"
                    >
                      <span>{service.name}</span>
                      <span className="text-xs text-[#A77B69] tabular-nums whitespace-nowrap">
                        {service.samplePrice}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-2 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#49362F] hover:text-[#A77B69] transition-colors cursor-pointer whitespace-nowrap group/btn"
                  >
                    <span>Explore Services</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#C6A46A] transition-transform duration-200 group-hover/btn:translate-x-1"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleEnquireService(category.title)}
                    className="text-xs font-medium text-[#A77B69] hover:text-[#49362F] underline underline-offset-4 decoration-[#C6A46A]/60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiet Demonstration Disclaimer */}
        <p className="mt-10 text-xs text-[#49362F]/60 text-center">
          {servicesSection.disclaimer}
        </p>
      </div>

      {/* Interactive Service Menu Detail Drawer / Modal */}
      {selectedCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#2D201B]/60 backdrop-blur-[2px]"
          onClick={() => setSelectedCategory(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#F5EEE8] h-full overflow-y-auto shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Image Header */}
            <div className="relative h-56 sm:h-64 shrink-0">
              <SalonImage
                src={selectedCategory.image}
                alt={selectedCategory.title}
                containerClassName="w-full h-full"
                className={selectedCategory.imageClassName || ''}
                fallbackTitle={selectedCategory.title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#2D201B]/75 via-[#2D201B]/20 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label="Close service menu"
                className="absolute top-4 right-4 w-10 h-10 rounded-sm bg-[#F5EEE8]/95 text-[#49362F] hover:bg-[#FFFFFF] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-[#FFFFFF]">
                <p className="text-xs tracking-[0.18em] text-[#E9D7BC] uppercase mb-1">
                  Category {selectedCategory.number}
                </p>
                <h3 id="service-drawer-title" className="font-serif text-2xl sm:text-3xl font-medium">
                  {selectedCategory.title}
                </h3>
              </div>
            </div>

            {/* Service List Details */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <p className="text-sm leading-relaxed text-[#49362F]/80 mb-7">
                {selectedCategory.shortDescription}
              </p>

              <div className="border-t border-[#D8BFAE]">
                {selectedCategory.services.map((service) => (
                  <div
                    key={service.name}
                    className="py-4 border-b border-[#D8BFAE]/70 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-serif text-lg text-[#49362F] font-medium">
                        {service.name}
                      </h4>
                      <p className="text-xs text-[#A77B69] mt-0.5 tabular-nums">
                        Approx. {service.duration} · Sample Guide {service.samplePrice}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEnquireService(selectedCategory.title, service.name)}
                      className="px-3.5 py-2 text-xs font-medium text-[#49362F] border border-[#49362F]/35 hover:bg-[#49362F] hover:text-[#FFFFFF] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#49362F]/65">
                All listed services, durations, and guide prices are editable sample demonstration content and do not imply availability at a real salon.
              </p>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={() => handleEnquireService(selectedCategory.title)}
                  className="w-full py-3.5 px-6 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors rounded-sm cursor-pointer"
                >
                  Enquire About {selectedCategory.title}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
