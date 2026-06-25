import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Do you deliver island-wide in Sri Lanka?',
    answer: 'Yes, we deliver to all corners of Sri Lanka including Colombo, Kandy, Galle, Jaffna, and everywhere in between. Delivery times vary by location.'
  },
  {
    question: 'What are your delivery charges?',
    answer: 'We charge a flat delivery fee of රු. 450 for orders below රු. 10,000. Orders above රු. 10,000 qualify for free delivery.'
  },
  {
    question: 'Can I pay Cash on Delivery (COD)?',
    answer: 'Yes, Cash on Delivery is available for most locations in Sri Lanka. You can select COD at checkout.'
  },
  {
    question: 'How do I choose the right size?',
    answer: 'Each product page includes available sizes. We recommend checking our size guide or contacting us if you are unsure about your fit.'
  },
  {
    question: 'What is your return policy?',
    answer: 'We accept returns within 30 days of delivery for unused items with original tags attached. Please visit our Returns page for full details.'
  },
  {
    question: 'How long does delivery take?',
    answer: 'Colombo deliveries usually take 1-3 business days. Outstation deliveries may take 3-7 business days depending on the location.'
  },
  {
    question: 'Do you have a physical store?',
    answer: 'Currently we operate online only, but you can visit our showroom at 45 Galle Road, Colombo 03 by appointment.'
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="text-amber-700" size={28} />
          </div>
          <h1 className="font-serif text-4xl font-bold text-stone-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-stone-600">Find answers to common questions about fasfashion.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-stone-50 p-6 rounded-xl">
              <h3 className="font-semibold text-stone-900 mb-2">{faq.question}</h3>
              <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
