import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { User, Lock } from "lucide-react";

const API_BASE_URL = "http://localhost:5001/api";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (data.success) {
        // Store auth token and user data
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('userData', JSON.stringify(data.data.user));
        
        toast.success("Login successful! Redirecting to home page...");
        
        // Direct redirect to home page
        setTimeout(() => {
          window.location.replace("http://localhost:8081");
        }, 2000);
      } else {
        toast.error(data.error?.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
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
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-background to-secondary/50 flex-col items-center justify-center relative overflow-hidden">
        <img
          src="/login.jpg"
          alt="Login background"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 text-center">
          <div className="mb-8">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2926/2926486.png"
              alt="bicycle logo"
              className="w-20 h-20 mx-auto rounded-2xl bg-white p-2"
            />
          </div>
          <h1 className="text-4xl font-black mb-3 text-foreground">Welcome Back</h1>
          <p className="text-xl text-muted-foreground font-semibold">Bicycle Portal Account</p>
          <p className="text-2xl font-bold mt-64 text-foreground">
            Join the ride,<br />connect with the world.
          </p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-md bg-card rounded-3xl shadow-2xl p-12">
          <h2 className="text-3xl font-black text-center mb-8 text-foreground">Login</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="pl-12 bg-secondary/50 h-14 text-lg"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className="pl-12 bg-secondary/50 h-14 text-lg"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                  Remember me
                </label>
              </div>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot?
              </a>
            </div>

            <Button type="submit" className="w-full h-14 text-lg font-bold" disabled={loading}>
              {loading ? "Logging in..." : "Log in"}
            </Button>
          </form>

          <div className="text-center mt-6">
            <span className="text-muted-foreground">New here? </span>
            <a href="/signup" className="text-primary font-semibold hover:underline">
              Sign up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
