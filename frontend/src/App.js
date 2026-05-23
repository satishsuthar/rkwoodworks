import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import useLenis from "@/lib/useLenis";
import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import TrustStrip from "@/sections/TrustStrip";
import Services from "@/sections/Services";
import Process from "@/sections/Process";
import AIStudio from "@/sections/AIStudio";
import Portfolio from "@/sections/Portfolio";
import Testimonials from "@/sections/Testimonials";
import FAQ from "@/sections/FAQ";
import FinalCTA from "@/sections/FinalCTA";
import Footer from "@/sections/Footer";
import FloatingPill from "@/components/FloatingPill";
import AdminLeads from "@/pages/AdminLeads";

function HomePage() {
  useLenis();
  return (
    <div className="App relative">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <AIStudio />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingPill />
    </div>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/leads" element={<AdminLeads />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        theme="dark"
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#1C1917",
            border: "1px solid #292524",
            color: "#FAFAF9",
            borderRadius: 0,
          },
        }}
      />
    </>
  );
}

export default App;
