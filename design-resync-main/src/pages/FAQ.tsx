import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      question: "About our profile?",
      answer: "You can update your profile, add bikes and track your rides in the profile dashboard section. Access is via the homepage menu once logged in.",
    },
    {
      question: "News and topics?",
      answer: "Stay tuned to our Blog section for the latest cycling news, events, and expert tips.",
    },
    {
      question: "How to use?",
      answer: "Simply log in, select your bike or rider, and access all features from the dashboard. For new users, see our Tutorials section below.",
    },
    {
      question: "Booking maintenance?",
      answer: "Maintenance is booked via the Bike Condition tab; get instant slots with local partners or opt for door-step pickup.",
    },
    {
      question: "Participation & audience tickets?",
      answer: "Go to the 'Upcoming Challenges' section for your rider. Use either 'Participate' or 'Audience Tickets' as needed. Both redirect you to secure registration pages.",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto bg-card rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-accent py-8 px-8">
          <h1 className="text-4xl font-bold text-primary-foreground">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 p-8">
          {/* Left Side - FAQs */}
          <div className="flex-1">
            {/* Search */}
            <div className="relative mb-6">
              <Input
                type="text"
                placeholder="Search question here"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-secondary/50 pl-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            </div>

            {/* Accordion */}
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="bg-secondary/30 rounded-lg px-4 border-none"
                >
                  <AccordionTrigger className="text-lg font-semibold hover:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Right Side - Illustration */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/faqs-4725874-3939576.png"
              alt="FAQ illustration"
              className="w-full max-w-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
