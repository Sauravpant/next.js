"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Divider } from "primereact/divider";

const RegistrationPage = () => {
  const router = useRouter();
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<string>("");

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    // Check if passwords match
    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }
    setIsLoading(true);

    // Simulate API call and on successful registration and redirect to login
    router.push("/auth/login");
    setIsLoading(false);
  };

  const header = (
    <div className="text-center py-4">
      <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
        <i className="pi pi-user-plus text-3xl text-blue-600"></i>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card
        header={header}
        className="w-full max-w-md bg-white shadow-2xl rounded-2xl border-0">
        <div className="px-6 pb-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-slate-800 mb-2">
              Create Account
            </h1>
            <p className="text-slate-600">
              Sign up to get started with your account
            </p>
          </div>
          <form onSubmit={handleRegistration} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Full Name
              </label>
              <InputText
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full p-3 border-slate-200 outline-none focus:ring-3 focus:ring-blue-400 rounded-xl"
                required
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <InputText
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="saurav@email.com"
                className="w-full p-3 border-slate-200 outline-none focus:ring-3 focus:ring-blue-400 rounded-xl"
                required
                type="email"
              />
            </div>
            <div className="space-y-2 mb-10">
              <label className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <Password
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full"
                inputClassName="w-full p-3 border-slate-200 outline-none focus:ring-3 focus:ring-blue-400 rounded-xl"
                feedback={true}
                required
              />
            </div>
            <div className="space-y-2 mb-10">
              <label className="block text-sm font-medium text-slate-700">
                Confirm Password
              </label>
              <Password
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full"
                inputClassName="w-full p-3 border-slate-200 outline-none focus:ring-3 focus:ring-blue-400 rounded-xl"
                feedback={false}
                required
              />
              {passwordError && (
                <p className="text-red-500 text-sm mt-1">{passwordError}</p>
              )}
            </div>

            <Button
              type="submit"
              label={isLoading ? "Creating Account..." : "Create Account"}
              className="w-full p-3.5 bg-blue-600 hover:bg-blue-700 border-blue-600 text-white font-medium rounded-xl transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
              disabled={isLoading}
            />
          </form>
          <Divider align="center" className="my-6">
            <span className="text-slate-500 text-sm px-3 bg-white">
              or continue with
            </span>
          </Divider>
          <div className="mb-6">
            <button
              type="button"
              className="w-full p-3 border border-slate-200 text-slate-700 hover:bg-blue-300 font-medium rounded-xl transition-all duration-200 flex items-center justify-center gap-2 bg-blue-400">
              <i className="pi pi-google"></i>
              <span>Continue with Google</span>
            </button>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-600">
              Already have an account?
              <Link
                href="/auth/login"
                className="font-medium ml-2 text-blue-600 hover:text-blue-500 transition-colors duration-200">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RegistrationPage;
