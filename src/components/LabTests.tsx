"use client";

import React, { useState } from "react";
import {
  FlaskConical,
  Ear,
  Speech,
  Check,
  Calendar,
  ArrowUpRight,
} from "lucide-react";
import { LAB_TEST_CATEGORIES } from "@/data/hospitalData";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { SpotlightCard } from "@/components/SpotlightCard";

interface LabTestsProps {
  onOpenBookingModal: (
    departmentId?: string,
    doctorId?: string,
    prefilledNotes?: string
  ) => void;
}

export function LabTests({ onOpenBookingModal }: LabTestsProps) {
  const [selectedByCategory, setSelectedByCategory] = useState<
    Record<string, string[]>
  >({});

  const toggleTest = (categoryId: string, testName: string) => {
    setSelectedByCategory((prev) => {
      const current = prev[categoryId] || [];
      const exists = current.includes(testName);
      return {
        ...prev,
        [categoryId]: exists
          ? current.filter((t) => t !== testName)
          : [...current, testName],
      };
    });
  };

  const handleBookCategory = (categoryId: string) => {
    const chosen = selectedByCategory[categoryId] || [];
    const notes =
      chosen.length > 0
        ? `Requested lab tests / services: ${chosen.join(", ")}`
        : undefined;
    onOpenBookingModal(categoryId, undefined, notes);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Ear":
        return <Ear className="w-5 h-5 text-[#1C382B]" />;
      case "Speech":
        return <Speech className="w-5 h-5 text-[#1C382B]" />;
      default:
        return <FlaskConical className="w-5 h-5 text-[#1C382B]" />;
    }
  };

  return (
    <section
      id="lab-tests"
      className="scroll-mt-20 py-16 sm:py-24 border-b border-[#ECE7DE] bg-[#F5F2EC]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <AnimateOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-5 h-[1px] bg-[#6B7B73]"></span>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#63746C] font-semibold flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-[#1C382B]" />
                  <span>Lab tests &amp; specialized diagnostics</span>
                </p>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#18231E] max-w-2xl font-normal leading-[1.18]">
                Diagnostic precision, <br />
                <span className="italic">hearing &amp; speech care.</span>
              </h2>
            </div>

            <div className="max-w-sm text-sm text-[#5D6B64] border-l-2 border-[#1C382B]/30 pl-4">
              Select specific tests below or book a comprehensive diagnostic evaluation — routed directly to our Hajira Care Desk.
            </div>
          </div>
        </AnimateOnScroll>

        {/* Lab Test Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {LAB_TEST_CATEGORIES.map((category, idx) => {
            const selectedTests = selectedByCategory[category.id] || [];

            return (
              <AnimateOnScroll key={category.id} delayMs={idx * 120}>
                <div id={category.id} className="scroll-mt-28 h-full">
                  <SpotlightCard
                    spotlightColor="rgba(28, 56, 43, 0.07)"
                    className="group bg-white rounded-3xl border border-[#E7E2D8] hover:border-[#1C382B]/50 p-6 sm:p-8 card-hover-lift flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#EAEFEA] transition-all duration-300">
                            {getIcon(category.iconName)}
                          </div>
                          <div>
                            <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-[#1C382B] bg-[#EAEFEA] px-2.5 py-0.5 rounded-full mb-1">
                              Lab Tests
                            </span>
                            <h3 className="font-editorial text-2xl sm:text-3xl text-[#18231E] font-normal leading-tight group-hover:text-[#1C382B] transition-colors">
                              {category.title}
                            </h3>
                          </div>
                        </div>

                        <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E7E2D8] flex items-center justify-center text-[#68786F] shrink-0">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>

                      <p className="text-xs uppercase tracking-wider font-semibold text-[#63746C] mb-2">
                        {category.subtitle}
                      </p>
                      <p className="text-sm text-[#53625B] leading-relaxed mb-6">
                        {category.description}
                      </p>

                      {/* Selectable Tests / Services List */}
                      <div className="border-t border-[#EFEBE4] pt-5">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#55635B]">
                            Available Tests &amp; Services ({category.tests.length})
                          </span>
                          {selectedTests.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedByCategory((prev) => ({
                                  ...prev,
                                  [category.id]: [],
                                }))
                              }
                              className="text-[11px] font-medium text-[#1C382B] hover:underline cursor-pointer"
                            >
                              Clear ({selectedTests.length})
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {category.tests.map((test) => {
                            const isChecked = selectedTests.includes(test);
                            return (
                              <button
                                key={test}
                                type="button"
                                onClick={() => toggleTest(category.id, test)}
                                aria-pressed={isChecked}
                                className={`flex items-start gap-2.5 p-3 rounded-xl border text-left text-xs transition-all duration-200 cursor-pointer ${
                                  isChecked
                                    ? "bg-[#F3F6F3] border-[#1C382B] text-[#18231E] font-semibold shadow-2xs"
                                    : "bg-[#FAF8F5] border-[#E7E2D8] text-[#3B4A43] hover:border-[#1C382B]/50 hover:bg-white font-medium"
                                }`}
                              >
                                <span
                                  className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                    isChecked
                                      ? "bg-[#1C382B] border-[#1C382B] text-white"
                                      : "bg-white border-[#CFC8BB] text-transparent"
                                  }`}
                                >
                                  <Check className="w-3 h-3" />
                                </span>
                                <span className="leading-snug">{test}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Booking Action */}
                    <div className="pt-6 mt-6 border-t border-[#EFEBE4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs text-[#6B7B73]">
                        {selectedTests.length > 0
                          ? `${selectedTests.length} test${selectedTests.length > 1 ? "s" : ""} selected for booking`
                          : "Tap tests above to pre-select, or book full assessment"}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleBookCategory(category.id)}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-[#1C382B] hover:bg-[#12281E] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {selectedTests.length > 0
                            ? `Book (${selectedTests.length}) Selected`
                            : "Book Lab Evaluation"}
                        </span>
                      </button>
                    </div>
                  </SpotlightCard>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>

        <AnimateOnScroll delayMs={180}>
          <p className="text-center text-xs text-[#788880] italic">
            Audiological diagnostic testing &amp; speech therapy sessions are available at Hajira Hospital, Kanispora – Baramulla. Confirm test slots via WhatsApp (+91 6005090515).
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
