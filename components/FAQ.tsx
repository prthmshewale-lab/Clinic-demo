'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "What should I prepare for my first session?",
    answer: "No special preparation is needed. Just bring an open mind and be ready to discuss what brings you to therapy. You might find it helpful to think about your goals and what you hope to achieve through the therapeutic process."
  },
  {
    question: "What can I expect in my first counselling session?",
    answer: "The first session is a gentle introduction. We'll talk about what brings you to counselling, your goals, and any questions you may have. It's also an opportunity to see if we're a good fit to work together. My goal is to create a safe, supportive environment where you feel heard and respected."
  },
  {
    question: "How many sessions will I need?",
    answer: "Every person's healing journey is unique. Some clients find benefit after a few sessions, while others prefer ongoing support over several months. We'll discuss your goals and progress together and adjust the frequency as needed."
  },
  {
    question: "Do you offer online or virtual sessions?",
    answer: "Yes. I offer both in-person and secure online counselling sessions, allowing you to choose the format that feels most comfortable and accessible for you."
  },
  {
    question: "Do you work with couples and families?",
    answer: "Yes. I support individuals, couples, and families seeking to strengthen communication, rebuild trust, and navigate relational challenges in a safe, guided setting."
  },
  {
    question: "Is everything I share confidential?",
    answer: "Yes. Everything you share is strictly confidential, with a few legal exceptions (such as risk of harm to yourself or others, or when required by law)."
  },
  {
    question: "What is your session fee?",
    answer: "Please contact me directly for current rates, as they may vary depending on session type (individual, couple, or family)."
  },
  {
    question: "What are your accepted payment methods?",
    answer: "Payment can be made via e-transfer at the time of your session. Receipts are provided for all payments."
  },
  {
    question: "Do you accept insurance coverage?",
    answer: "Many insurance plans cover counselling services provided by a Registered Clinical Counsellor. Please check with your provider to confirm your eligibility for reimbursement."
  },
  {
    question: "What is your cancellation policy?",
    answer: "I kindly ask for at least 24 hours' notice if you need to cancel or reschedule your appointment. This allows me to offer the time to another client."
  },
  {
    question: "Do I need a referral to book an appointment?",
    answer: "No referral is needed. You can contact me directly to book a session or schedule a free consultation."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 6);

  return (
    <section className="py-20 bg-white rounded-2xl shadow-sm mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-4">
            Getting Started FAQ
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Answers to help you begin your therapeutic journey with confidence.
          </p>
        </div>

        <div className="space-y-2">
          {visibleFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="border-b border-gray-200 pb-6 cursor-pointer group"
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <div className="flex items-center justify-between py-4">
                  <h3 className={`text-xl font-semibold transition-colors duration-300 ${isOpen ? 'text-primary-light' : 'text-primary-dark group-hover:text-primary-light'}`}>
                    {faq.question}
                  </h3>
                  <div className={`text-primary-light transition-transform duration-300 ${isOpen ? 'scale-125 rotate-12' : ''}`}>
                    <span className="text-2xl font-bold">{isOpen ? '−' : '+'}</span>
                  </div>
                </div>
                <div 
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }}
                >
                  <p className="text-gray-600 leading-relaxed pb-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="bg-primary-dark hover:bg-primary-light text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center mx-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 mr-2 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
            {showAll ? 'See Fewer FAQ Questions' : 'See More FAQ Questions'}
          </button>
        </div>
      </div>
    </section>
  );
}
