"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

export default function FaqAccordion({
  faqItems,
  isHomepage,
}: {
  faqItems: FaqItem[];
  isHomepage: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqItems.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            {/* BUTTON */}
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className={`flex w-full items-center justify-between text-left transition hover:bg-gray-50 ${
                isHomepage ? "px-4 py-3.5 sm:px-5 sm:py-4" : "px-5 py-4 sm:px-6 sm:py-5"
              }`}
            >
              <h3 className="pr-4 text-base font-semibold text-gray-800 sm:text-lg">
                {faq.question}
              </h3>

              {/* Animated Plus Icon */}
              <span
                className={`${isHomepage ? "h-8 w-8 text-xl" : "h-9 w-9 text-2xl"} flex items-center justify-center rounded-full bg-yellow-100 font-bold text-yellow-600 transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            {/* ANSWER */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className={`${isHomepage ? "px-5 py-4" : "px-6 py-5"} border-t border-gray-100`}>
                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
