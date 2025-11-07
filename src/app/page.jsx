"use client";
import Link from "next/link";
import {
  FaGoogle,
  FaChartLine,
  FaLock,
  FaFolderOpen,
  FaBook,
} from "react-icons/fa";
import Soon from "../../Soon";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">f</span>
            </div>
            <span className="text-xl font-bold text-blue-600">4Future</span>
          </div>

          {/* Auth buttons – hidden on mobile */}
          <div className="hidden sm:flex space-x-3">
            <Link
              href="/auth/signin"
              className="px-4 py-2 text-sm font-semibold text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
            >
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md hover:bg-green-700"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left - Info */}
          <div className="space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Track your learning journey. Share it with the world.
            </h1>
            <p className="text-base text-gray-700 max-w-lg">
              4Future lets you build public trackers that inspire others.
              Organize your series, manage your vaults, and stay focused.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <FaChartLine className="text-blue-600 mt-0.5" />
                <span className="text-gray-800 font-medium">
                  Track progress
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FaBook className="text-green-600 mt-0.5" />
                <span className="text-gray-800 font-medium">
                  Series-based learning
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FaLock className="text-purple-600 mt-0.5" />
                <span className="text-gray-800 font-medium">
                  Personal vault
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FaFolderOpen className="text-orange-500 mt-0.5" />
                <span className="text-gray-800 font-medium">Image vault</span>
              </div>
            </div>
          </div>

          {/* Right - Auth Form */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 w-full">
            <form className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md disabled:bg-gray-400 flex items-center justify-center gap-2"
              >
                Log In
              </button>

              <div className="text-center">
                <Link
                  href="#"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full py-3 border border-gray-300 rounded-md text-gray-700 font-medium flex items-center justify-center gap-2 hover:bg-gray-50"
              >
                <FaGoogle className="text-red-500" />
                Continue with Google
              </button>

              <div className="text-center mt-4">
                <Link
                  href="/auth/signup"
                  className="inline-block px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-md text-sm"
                >
                  Create New Account
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Feature Section – Title Only */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-gray-900">
              Platform features
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Everything you need to learn and share.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Learning Series",
              "Learning Tracker",
              "Expense Vault",
              "Image Vault",
              "Smart Scheduler",
              "Focus Timer",
            ].map((title, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-md p-4 text-center hover:shadow-sm transition-shadow"
              >
                <h3 className="font-medium text-gray-900 text-sm">{title}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="w-full min-h-screen fixed bg-blue-900/50 bg-opacity-10 top-0 right-0">
        <Soon /> <br />
        <Link href="https://utsabadhikari.me" className="fixed text-center bottom-0 text-black font-bold underline">utsabadhikari.me</Link>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">f</span>
              </div>
              <span className="text-lg font-bold text-blue-600">4Future</span>
            </div>
            <p className="text-sm text-gray-600 text-center md:text-right">
              © {new Date().getFullYear()} 4Future. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
