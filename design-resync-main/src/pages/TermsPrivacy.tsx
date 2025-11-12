import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, FileText, Users, Lock, AlertTriangle, Scale, CheckCircle } from "lucide-react";

const TermsPrivacy = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [hasRead, setHasRead] = useState(false);

  const sections = [
    {
      title: "Accepting the terms",
      icon: CheckCircle,
      content: [
        {
          subtitle: "Acceptance",
          text: "By accessing or using this website, you confirm your acceptance of the terms and conditions outlined herein. Continued usage signifies agreement and compliance with all updates posted periodically by the platform.",
        },
        {
          subtitle: "Eligibility",
          text: "You must be at least 13 years old with legal consent to use this service and form binding agreements. Only intended for users in legal jurisdictions.",
        },
      ],
    },
    {
      title: "Usage & account",
      icon: FileText,
      content: [
        {
          subtitle: "",
          text: "Accounts should be used for their intended personal, recreational or competitive purposes. Sharing, resale, or automated abuse may result in termination of service. Maintain confidentiality of your login information.",
        },
        {
          subtitle: "",
          text: "Abusive content, spamming, or fraudulent uploads will trigger immediate review and can lead to suspension without refund.",
        },
      ],
    },
    {
      title: "Content policy",
      icon: FileText,
      content: [
        {
          subtitle: "",
          text: "All ride logs, posts, or shared data must respect privacy, avoid hate, and be appropriate for a family/cycling community audience. Inappropriate content may be removed and/or reported.",
        },
        {
          subtitle: "",
          text: "Images, messages, and challenge records may be used for analytics and leaderboard display in anonymized form.",
        },
      ],
    },
    {
      title: "Community rules",
      icon: Users,
      content: [
        {
          subtitle: "",
          text: "Respect others. Harassment, trolling, bullying, or inciting conflict on the platform is strictly prohibited. Contributions should be constructive and in the spirit of sportsmanship and learning.",
        },
        {
          subtitle: "",
          text: "We encourage inclusive participation regardless of skill, gender, or age.",
        },
      ],
    },
    {
      title: "Data & privacy",
      icon: Lock,
      content: [
        {
          subtitle: "",
          text: "Your registration data is protected on secure servers. We do not sell your data. Analytics and service emails are used only for service experience improvements and not advertisements.",
        },
        {
          subtitle: "",
          text: "You can request correction or full deletion of your data at any time via our support contact, as per privacy policy.",
        },
      ],
    },
    {
      title: "Liability policy",
      icon: AlertTriangle,
      content: [
        {
          subtitle: "",
          text: "Participation in rides and events involves risk. The platform is not liable for injury or damage outside of direct errors in equipment provided by us. Please consult a health professional before beginning new physical activities.",
        },
        {
          subtitle: "",
          text: "All online payments are handled securely by industry providers. We never store raw payment details.",
        },
      ],
    },
    {
      title: "General legal notes",
      icon: Scale,
      content: [
        {
          subtitle: "",
          text: "All policies are governed by the laws of India. Disputes may be resolved at Bengaluru courts. Any change to terms will be notified to users by email or site banner at minimum.",
        },
        {
          subtitle: "",
          text: "Continued use designates acceptance of any updated terms going forward.",
        },
      ],
    },
  ];

  const currentSection = sections[activeSection];
  const SectionIcon = currentSection.icon;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto bg-card rounded-3xl shadow-2xl overflow-hidden border border-border">
          <div className="flex flex-col lg:flex-row min-h-[75vh]">
            {/* Navigation Sidebar */}
            <div className="lg:w-80 bg-secondary/30 border-r border-border p-8">
              <div className="flex items-center gap-3 mb-8">
                <Shield className="w-8 h-8 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Legal Center</h2>
              </div>
              
              <nav className="space-y-3">
                {sections.map((section, idx) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveSection(idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                        activeSection === idx
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-semibold">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-auto pt-8">
                <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                  <Checkbox
                    id="readCheck"
                    checked={hasRead}
                    onCheckedChange={(checked) => setHasRead(checked as boolean)}
                  />
                  <label
                    htmlFor="readCheck"
                    className="text-sm font-medium text-foreground cursor-pointer"
                  >
                    I read every key detail
                  </label>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-8 lg:p-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <SectionIcon className="w-8 h-8 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-foreground">{currentSection.title}</h1>
              </div>

              <div className="space-y-6 mb-8">
                {currentSection.content.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    {item.subtitle && (
                      <h3 className="text-lg font-semibold text-primary">{item.subtitle}</h3>
                    )}
                    <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button
                  size="lg"
                  disabled={!hasRead}
                  className="px-12 font-bold text-lg"
                >
                  <CheckCircle className="mr-2 w-5 h-5" />
                  AGREE
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPrivacy;
