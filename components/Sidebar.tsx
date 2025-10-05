"use client";
import { useState } from "react";
import Link from "next/link";

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div
      className={`
       shadow-2xl h-screen transition-all duration-300 flex flex-col ${
         sidebarOpen ? "w-40 sm:w-45 md:w-50 lg:w-64" : " w-10 md:w-15"
       }`}>
      <div className="flex items-center justify-end p-4">
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <i className="pi pi-bars text-xl cursor-pointer"></i>
        </button>
      </div>
      <div className="flex flex-col items-center space-y-10 pt-8">
        <Link
          href="/user/dashboard/page1"
          className="lg:text-xl font-semibold hover:scale-105">
          {sidebarOpen ? "Page 1" : "1"}
        </Link>
        <Link
          href="/user/dashboard/page2"
          className="lg:text-xl font-semibold hover:scale-105">
          {sidebarOpen ? "Page 2" : "2"}
        </Link>
        <Link
          href="/user/dashboard/page3"
          className="lg:text-xl font-semibold hover:scale-105">
          {sidebarOpen ? "Page 3" : "3"}
        </Link>
        <Link
          href="/user/dashboard/page4"
          className="lg:text-xl font-semibold hover:scale-105">
          {sidebarOpen ? "Page 4" : "4"}
        </Link>
        <Link
          href="/user/dashboard/page5"
          className="lg:text-xl font-semibold hover:scale-105">
          {sidebarOpen ? "Page 5" : "5"}
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
