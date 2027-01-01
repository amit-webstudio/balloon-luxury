import FaqAccordion from "./FaqAccordion";

export default function FAQ({
  city = "",
  faqs,
}: {
  city?: string;
  faqs?: Array<{ question: string; answer: string }>;
}) {
  const isHomepage = !city;

  const defaultFaqs = [
    {
      question: `Do you provide same day balloon decoration services in ${
        city || "your city"
      }?`,
      answer:
        "Yes, we provide same day decoration setup in major cities based on availability.",
    },

    {
      question: "Which cities do you serve?",
      answer:
        "Jaipur, Delhi NCR, Gurgaon, Noida, Mumbai, Pune, Bangalore, Hyderabad, Chennai, Kolkata and more major cities.",
    },

    {
      question: `How can I book balloon decoration services in ${
        city || "your city"
      }?`,
      answer:
        "You can directly book through WhatsApp or call our team instantly.",
    },

    {
      question: "Do you customize decoration themes?",
      answer:
        "Yes, we create personalized decoration themes for every celebration.",
    },

    {
      question: `What events do you decorate in ${
        city || "your city"
      }?`,
      answer:
        "Birthdays, anniversaries, baby showers, proposals and romantic setups.",
    },
  ];

  const items = faqs ?? defaultFaqs;
  const grouped = new Map<string, { question: string; answers: Set<string> }>();
  for (const { question, answer } of items) {
    const key = question.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?.!]+$/, "").trim();
    const entry = grouped.get(key) ?? { question, answers: new Set<string>() };
    entry.answers.add(answer.trim());
    grouped.set(key, entry);
  }
  const faqItems = Array.from(grouped.values(), ({ question, answers }) => ({
    question,
    answer: [...answers].join(" "),
  }));

  // FAQ Schema for SEO (rendered server-side)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      {/* SEO FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <section
        id="faq"
        className={`bg-gradient-to-b from-white via-purple-50 to-white px-4 sm:px-6 ${
          isHomepage ? "py-10 md:py-12 lg:py-14" : "py-12 md:py-16 lg:py-20"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          {/* TOP */}
          <div className={`text-center ${isHomepage ? "mb-6 sm:mb-8" : "mb-8 sm:mb-10"}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
              FAQ
            </p>

            <h2
              className="mt-3 text-2xl font-black sm:text-4xl md:text-5xl"
              style={{
                background:
                  "linear-gradient(90deg, #ff6b6b 0%, #ffa500 25%, #4ecdc4 50%, #ff1493 75%, #9d4edd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm text-gray-600">
              Quick answers about bookings and decoration setup.
            </p>
          </div>

          {/* FAQ LIST */}
          <FaqAccordion faqItems={faqItems} isHomepage={isHomepage} />
        </div>
      </section>
    </>
  );
}
