"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "What are the benefits of Thai massage in Navi Mumbai?",
    answer:
      "Thai massage improves flexibility, relieves stress, reduces muscle tension, and promotes overall wellness and relaxation.",
  },
  {
    question: "Do I need to book an appointment before visiting Arth Thai Spa?",
    answer:
      "Yes, advance booking is recommended to ensure availability and provide you with the best spa experience.",
  },
  {
    question: "Which massage is best for stress relief and relaxation?",
    answer:
      "Thai Massage, Hot Oil Massage, and Full Body Massage are ideal for stress relief and complete relaxation.",
  },
  {
    question: "What is included in a Full Body Massage?",
    answer:
      "A Full Body Massage focuses on the entire body to reduce tension, improve circulation, and promote relaxation.",
  },
  {
    question: "Is Deep Tissue Massage suitable for muscle pain?",
    answer:
      "Yes, Deep Tissue Massage helps relieve chronic muscle pain, stiffness, and tension by targeting deeper muscle layers.",
  },
  {
    question: "Do you offer authentic Thai massage in Navi Mumbai?",
    answer:
      "Yes, Arth Thai Spa offers authentic Thai massage therapies performed by trained and experienced therapists.",
  },
  {
    question: "How can I book a massage appointment at Arth Thai Spa?",
    answer:
      "You can book your appointment easily through WhatsApp or by calling our spa directly.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF8FB] to-[#FFF2F7] py-24">
      {/* Background Decorative Effects */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-pink-100/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />

      <div className="section-shell relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#D93F77]">
            FAQ'S
          </span>

          <h2 className="mt-4 text-4xl font-bold  text-[#D93F77] md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
            Get answers to common questions about Thai massage, wellness
            treatments, appointments, and spa services at Arth Thai Spa in Navi
            Mumbai.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="mt-14 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-pink-100
                  bg-white
                  shadow-md
                  transition-all
                  duration-300
                  hover:shadow-xl
                "
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    p-6
                    text-left
                  "
                >
                  <h3 className="pr-6 text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-50 text-[#D93F77]">
                    {isOpen ? (
                      <FaMinus size={12} />
                    ) : (
                      <FaPlus size={12} />
                    )}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-pink-100 px-6 py-5">
                      <p className="leading-7 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}