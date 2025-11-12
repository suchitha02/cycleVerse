import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const API_BASE_URL = "http://localhost:5001/api";

const Subscription = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // Load subscription plans from API
  useEffect(() => {
    const loadPlans = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/subscriptions/plans`);
        const data = await response.json();
        
        if (data.success) {
          setPlans(data.data);
        } else {
          toast.error("Failed to load subscription plans");
        }
      } catch (error) {
        console.error("Error loading plans:", error);
        toast.error("Failed to connect to server");
      } finally {
        setLoading(false);
      }
    };

    // Check if user is logged in
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setCurrentUser(JSON.parse(userData));
    }

    loadPlans();
  }, []);

  const handleSubscribe = async (plan: any) => {
    try {
      // Check if user is logged in
      if (!currentUser) {
        toast.error("Please login first to subscribe");
        // Redirect to login page
        window.location.href = "/login";
        return;
      }

      console.log("Current User:", currentUser);
      console.log("Selected Plan:", plan);

      const subscriptionData = {
        userId: currentUser.id,
        planId: plan._id,
        billingCycle: "monthly",
        paymentMethod: "credit_card"
      };

      console.log("Subscription Data:", subscriptionData);

      const response = await fetch(`${API_BASE_URL}/subscriptions/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(subscriptionData)
      });

      const data = await response.json();
      console.log("Subscription Response:", data);

      if (data.success) {
        toast.success(`Successfully subscribed to ${plan.displayName}! 🎉`);
        
        // Update user data in localStorage
        const updatedUser = {
          ...currentUser,
          subscription: {
            type: plan.name,
            isActive: true,
            plan: plan.displayName
          }
        };
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        
        // Show success message with subscription details
        setTimeout(() => {
          toast.success(`Your ${plan.displayName} subscription is now active! You can now access all premium features.`, {
            duration: 5000
          });
        }, 1000);
        
      } else {
        console.error("Subscription failed:", data.error);
        toast.error(data.error?.message || "Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error("Subscription error:", error);
      toast.error("Failed to process subscription");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Loading subscription plans...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Image */}
      <div className="w-full h-64 overflow-hidden">
        <img
          src="/2d-preview.jpg"
          alt="2D Preview Configurator"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold text-center text-primary mb-12">
          Choose Your Bicycle Subscription Plan
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow flex flex-col"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">{plan.displayName?.charAt(0)}</span>
              </div>
              <h3 className="text-2xl font-bold text-primary text-center mb-2">
                {plan.displayName}
              </h3>
              <p className="text-3xl font-bold text-center text-foreground mb-3">
                ${plan.price?.monthly}/month
              </p>
              <p className="text-center text-muted-foreground mb-6">{plan.description}</p>

              <div className="space-y-3 mb-6 flex-1">
                {plan.features?.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check className="text-primary mt-1 flex-shrink-0" size={18} />
                    <span className="text-sm text-muted-foreground">{feature.name}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => handleSubscribe(plan)}
                className="w-full h-12 font-bold text-lg"
                disabled={currentUser?.subscription?.type === plan.name}
              >
                {currentUser?.subscription?.type === plan.name ? "Current Plan" : "Subscribe"}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-primary text-primary-foreground text-center py-6 mt-12">
        <p className="text-lg">
          © 2025 Bicycle Challenges | Need help?{" "}
          <a href="/faq" className="underline font-bold hover:text-accent">
            FAQ & Help Center
          </a>
        </p>
      </div>
    </div>
  );
};

export default Subscription;
