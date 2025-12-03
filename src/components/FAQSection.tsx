import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8F8F8] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-[#1A1A1A] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#6C6C6C]" style={{ fontSize: '18px' }}>
            Got questions? We've got answers.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span style={{ fontSize: '17px', fontWeight: 600 }} className="text-[#1A1A1A] pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  size={20}
                  className={`text-[#F6861D] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-[#6C6C6C]" style={{ fontSize: '15px', lineHeight: '1.7' }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-10">
          <p className="text-[#6C6C6C] mb-4">
            Still have questions?
          </p>
          <a 
            href="mailto:hello@coursecraft.com"
            className="inline-flex items-center gap-2 px-6 py-3 text-[#F6861D] border-2 border-[#F6861D] rounded-lg hover:bg-[#F6861D] hover:text-white transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
