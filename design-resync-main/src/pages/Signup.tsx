import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

const API_BASE_URL = "http://localhost:5001/api";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    username: "", 
    email: "", 
    password: "", 
    firstName: "", 
    lastName: "" 
  });
  const [strength, setStrength] = useState({ score: 0, label: "Password strength: " });
  const [loading, setLoading] = useState(false);

  const checkStrength = (password: string) => {
    let score = 0;
    if (password.length > 5) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const percent = score * 25;
    let label = "Password strength: ";
    if (score <= 1) label += "Weak";
    else if (score === 2 || score === 3) label += "Medium";
    else label += "Strong";

    setStrength({ score: percent, label });
  };

  const handlePasswordChange = (password: string) => {
    setFormData({ ...formData, password });
    checkStrength(password);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.username.length < 3) {
      toast.error("Username must be at least 3 characters!");
      return;
    }
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }
    if (!formData.email.includes('@')) {
      toast.error("Please enter a valid email address!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        // Store auth token and user data
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('userData', JSON.stringify(data.data.user));
        
        toast.success("Account created successfully! Redirecting to home page...");
        
        // Direct redirect to home page
        setTimeout(() => {
          window.location.replace("http://localhost:8081");
        }, 2000);
      } else {
        toast.error(data.error?.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        toast.error("Cannot connect to server. Please check if the server is running on localhost:5001");
      } else {
        toast.error("Failed to connect to server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-2/5 bg-secondary/30 items-center justify-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/201/201818.png"
          alt="SignUp Illustration"
          className="w-3/4 max-w-sm"
        />
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-foreground mb-8">Sign Up</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="text-primary font-semibold">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                  className="mt-2 bg-secondary/50 h-12 text-lg"
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-primary font-semibold">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                  className="mt-2 bg-secondary/50 h-12 text-lg"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="username" className="text-primary font-semibold">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                maxLength={30}
                className="mt-2 bg-secondary/50 h-12 text-lg"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-primary font-semibold">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="mt-2 bg-secondary/50 h-12 text-lg"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-primary font-semibold">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                required
                minLength={6}
                className="mt-2 bg-secondary/50 h-12 text-lg"
              />
              <Progress value={strength.score} className="mt-3 h-2" />
              <p className="text-sm text-muted-foreground mt-2 font-semibold">{strength.label}</p>
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-bold" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center mt-6">
            <span className="text-muted-foreground">Already have an account? </span>
            <a href="/login" className="text-primary font-semibold hover:underline">
              Login here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
