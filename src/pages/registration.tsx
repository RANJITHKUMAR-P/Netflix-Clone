import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import netflixLogo from "../assets/Netflix-Brand-Logo.png";
import backgroundImage from "../assets/B-netflix-04.png";
import { useAuth } from "../common/auth";

export default function Registration() {
  const { signUp, loading, error } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [passwordError, setPasswordError] = useState<string | null>(null);

  function validatePassword() {
    if (formData.password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
      return false;
    }
    setPasswordError(null);
    return true;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validatePassword()) return;
    
    try {
      await signUp(formData.email, formData.password);
      // Redirect to login with email pre-filled after successful registration
      navigate("/login", { 
        state: { registeredEmail: formData.email },
        replace: true 
      });
    } catch (error) {
      // Error is already handled in auth context
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  return (
    <div className="relative min-h-screen">
      <header className="relative z-10 p-4">
        <div className="w-40">
          <img
            className="w-full object-contain"
            src={netflixLogo}
            alt="Netflix logo"
          />
        </div>
      </header>

      <main className="relative z-0">
        <div
          className="absolute inset-0 bg-cover bg-center -z-10"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        ></div>
        <div className="absolute inset-0 bg-black/50 -z-10"></div>

        <form
          onSubmit={handleSubmit}
          className="relative mx-auto mt-20 w-full max-w-md bg-black/75 p-16 rounded-md"
        >
          <article>
            <h1 className="mb-6 text-3xl font-bold">Create Account</h1>

            {(error || passwordError) && (
              <div className="mb-4 p-2 bg-red-500 text-white rounded-md">
                {error || passwordError}
              </div>
            )}

            <section className="flex flex-col gap-4">
              <input
                className="rounded-md bg-gray-700 p-3 text-white outline-none"
                type="email"
                name="email"
                id="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                required
                autoComplete="email"
              />
              <input
                className="rounded-md bg-gray-700 p-3 text-white outline-none"
                type="password"
                name="password"
                id="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength={6}
                autoComplete="new-password"
              />
              <input
                className="rounded-md bg-gray-700 p-3 text-white outline-none"
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                minLength={6}
                autoComplete="new-password"
              />

              <button
                type="submit"
                disabled={loading || !!passwordError}
                className={`mt-6 rounded-md p-3 font-semibold text-white ${
                  loading || passwordError
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-netflixRed hover:bg-red-700"
                }`}
              >
                {loading ? "Creating Account..." : "Register"}
              </button>
            </section>

            <div className="mt-4 text-gray-400">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="text-white hover:underline">
                  Sign in now
                </Link>
              </p>
            </div>
          </article>
        </form>
      </main>
    </div>
  );
}