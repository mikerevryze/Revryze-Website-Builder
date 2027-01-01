import React, { lazy, Suspense, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

import { ScrollManager } from "@/components/ScrollManager";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import CaseStudies from "@/pages/CaseStudies";
import About from "@/pages/About";
import Apply from "@/pages/Apply";
import Booked from "@/pages/Booked";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/not-found";

const Funnel = lazy(() => import("@/pages/Funnel"));
const LaunchLab = lazy(() => import("@/pages/LaunchLab"));
const AlwaysOn = lazy(() => import("@/pages/AlwaysOn"));
const HowItWorks = lazy(() => import("@/pages/HowItWorks"));

const queryClient = new QueryClient();

const suspenseFallback = (
  <div
    className="min-h-screen flex items-center justify-center font-mono text-sm"
    style={{ backgroundColor: "#060807", color: "#8FA39A" }}
  >
    Loading…
  </div>
);

function Redirect({ to }: { to: string }) {
  const [, navigate] = useLocation();
  useEffect(() => {
    navigate(to, { replace: true });
  }, []);
  return null;
}

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        {/* Spine pages */}
        <Route path="/funnel">
          <Suspense fallback={suspenseFallback}><Funnel /></Suspense>
        </Route>
        <Route path="/results" component={CaseStudies} />
        <Route path="/services" component={Services} />
        <Route path="/launch-lab">
          <Suspense fallback={suspenseFallback}><LaunchLab /></Suspense>
        </Route>
        <Route path="/always-on">
          <Suspense fallback={suspenseFallback}><AlwaysOn /></Suspense>
        </Route>
        <Route path="/about" component={About} />
        <Route path="/apply" component={Apply} />
        <Route path="/booked" component={Booked} />
        <Route path="/simulator"><Redirect to="/" /></Route>
        {/* Legal */}
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        {/* 301-style redirects */}
        <Route path="/how-it-works">
          <Suspense fallback={suspenseFallback}><HowItWorks /></Suspense>
        </Route>
        <Route path="/case-studies"><Redirect to="/results" /></Route>
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollManager />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
