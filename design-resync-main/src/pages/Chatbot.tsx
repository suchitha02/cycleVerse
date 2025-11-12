import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

interface Message {
  text: string;
  isUser: boolean;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const chatOutputRef = useRef<HTMLDivElement>(null);

  const defaultMessages = [
    "Hello! How can I assist you with your bicycle today?",
    "I can help you with bike issues, challenge recommendations, or ride preparations.",
    'Ask me about maintenance, troubleshooting, or event info—example: "My brakes are noisy" or "bike chain rust".',
    "You can also get help with challenge registration and ticket purchases.",
  ];

  const keywordResponses = [
    {
      keywords: ["tyre", "flat", "puncture", "air", "tube"],
      response: "If your tyre is flat or punctured, inspect for sharp objects, patch or replace the tube, and use a pump. Always carry a patch kit and spare tube for longer rides.",
    },
    {
      keywords: ["brake", "pads", "not working", "squeak", "noise", "stopping"],
      response: "Brake problems? Inspect for worn pads, squeaky sound, or poor stopping. Clean and lubricate if needed. Visit a mechanic for serious tuning.",
    },
    {
      keywords: ["chain", "slip", "break", "lubricate", "oil", "rust"],
      response: "A slipping or rusty chain needs cleaning and lubrication. Use bike chain oil and avoid household oils. Replace if severely worn or stretched.",
    },
    {
      keywords: ["maintenance", "service", "mechanic", "fix"],
      response: "Regular bicycle maintenance includes cleaning, lubrication, checking tyre pressure, and brake adjustment. Schedule a mechanic visit every 3 months for best results.",
    },
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < defaultMessages.length) {
        setMessages((prev) => [...prev, { text: defaultMessages[index], isUser: false }]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 2100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (chatOutputRef.current) {
      chatOutputRef.current.scrollTop = chatOutputRef.current.scrollHeight;
    }
  }, [messages]);

  const getResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    
    for (const kr of keywordResponses) {
      for (const kw of kr.keywords) {
        if (lowerInput.includes(kw)) {
          return kr.response;
        }
      }
    }
    
    return "Sorry, I didn't quite get that. Ask me about bike problems, riding tips, maintenance, or upcoming challenges!";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { text: input, isUser: true }]);
    const userMsg = input;
    setInput("");

    setTimeout(() => {
      const botReply = getResponse(userMsg);
      setMessages((prev) => [...prev, { text: botReply, isUser: false }]);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-[750px] bg-card rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-5 px-6 text-center">
          <h1 className="text-2xl font-bold">Bicycle Assistant Chatbot</h1>
        </div>

        {/* Chat Output */}
        <div
          ref={chatOutputRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 bg-secondary/30"
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-[85%] rounded-xl px-6 py-4 ${
                msg.isUser
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "mr-auto bg-secondary text-foreground"
              }`}
            >
              <p className="text-base leading-relaxed">{msg.text}</p>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="flex border-t border-border items-center">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 border-0 resize-none rounded-none bg-secondary/50 text-base p-4 h-[70px]"
            required
          />
          <Button type="submit" className="w-20 rounded-none h-[70px] flex items-center justify-center">
            <Send size={20} />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
