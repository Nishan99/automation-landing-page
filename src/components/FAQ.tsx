import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "Is AutomateFlow free to use?",
    answer:
      "Yes. AutomateFlow offers a free plan that allows you to explore core automation features before upgrading to premium plans.",
    value: "item-1",
  },
  {
    question: "Do I need coding skills to use AutomateFlow?",
    answer:
      "No. You can create workflows using our visual builder. Advanced users can also integrate APIs and custom logic if needed.",
    value: "item-2",
  },
  {
    question: "Can I connect third-party tools and APIs?",
    answer:
      "Yes. AutomateFlow supports popular integrations, REST APIs, webhooks, and custom connections to fit your business needs.",
    value: "item-3",
  },
  {
    question: "Is my data secure on AutomateFlow?",
    answer:
      "Absolutely. We use encrypted connections, secure authentication, and enterprise-grade infrastructure to protect your data.",
    value: "item-4",
  },
  {
    question: "Can I cancel or change my subscription anytime?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time without long-term commitments.",
    value: "item-5",
  },
];


export const FAQ = () => {
  return (
    <section
      id="faq"
      className="container py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Frequently Asked{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Questions
        </span>
      </h2>

      <Accordion
        type="single"
        collapsible
        className="w-full AccordionRoot"
      >
        {FAQList.map(({ question, answer, value }: FAQProps) => (
          <AccordionItem
            key={value}
            value={value}
          >
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>

            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <h3 className="font-medium mt-4">
        Still have questions?{" "}
        <a
          rel="noreferrer noopener"
          href="#"
          className="text-primary transition-all border-primary hover:border-b-2"
        >
          Contact us
        </a>
      </h3>
    </section>
  );
};
