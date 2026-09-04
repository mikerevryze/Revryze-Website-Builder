import React, { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { BookCallLink } from "@/components/BookCallLink";
import { CTA_MICROCOPY_APPLY } from "@/content/site";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useSubmitLead } from "@workspace/api-client-react";

import { useSEO } from "@/hooks/use-seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const steps = [
  { id: "about", title: "About you" },
  { id: "business", title: "Your business" },
  { id: "growth", title: "Growth plans" },
  { id: "performance", title: "Opening performance" },
  { id: "setup", title: "Current setup" },
  { id: "alignment", title: "Alignment" },
];

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  companyName: z.string().min(2, "Company name is required"),
  role: z.string().min(2, "Role is required"),
  website: z.string().optional(),
  operatorType: z.string().min(1, "Operator type is required"),
  industry: z.string().min(1, "Industry is required"),
  industryOther: z.string().optional(),
  locationsOpen: z.string().min(1, "Number of locations is required"),
  description: z.string().optional(),
  openingsNext12Months: z.string().min(1, "Required"),
  markets: z.string().min(1, "Required"),
  timelineNextOpening: z.string().min(1, "Required"),
  biggestObstacle: z.string().optional(),
  successfulOpeningDefinition: z.string().optional(),
  knowBreakeven: z.string().min(1, "Required"),
  breakevenNumber: z.string().optional(),
  avgMonthlyBurn: z.string().min(1, "Required"),
  currentMarketingApproach: z.string().optional(),
  crmInUse: z.string().optional(),
  dedicatedSalesTeam: z.string().min(1, "Required"),
  pastPrelaunchExperience: z.string().optional(),
  budgetReadiness: z.string().min(1, "Required"),
  decisionTimeline: z.string().min(1, "Required"),
  howHeardAboutUs: z.string().optional(),
  anythingElse: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const inputStyle = {
  backgroundColor: "var(--ink)",
  borderColor: "var(--border-subtle)",
  color: "var(--bone)",
} as React.CSSProperties;

export default function Apply() {
  useSEO("Apply to work with us | Revryze", "Apply to work with Revryze for your next franchise prelaunch.");
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "", lastName: "", email: "", phone: "", companyName: "", role: "", website: "",
      operatorType: "", industry: "", industryOther: "", locationsOpen: "", description: "",
      openingsNext12Months: "", markets: "", timelineNextOpening: "", biggestObstacle: "",
      successfulOpeningDefinition: "", knowBreakeven: "", breakevenNumber: "", avgMonthlyBurn: "",
      currentMarketingApproach: "", crmInUse: "", dedicatedSalesTeam: "", pastPrelaunchExperience: "",
      budgetReadiness: "", decisionTimeline: "", howHeardAboutUs: "", anythingElse: "",
    },
    mode: "onTouched",
  });

  const submitLead = useSubmitLead();

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(step);
    const isValid = await form.trigger(fieldsToValidate as any);
    if (isValid) { setStep((prev) => Math.min(prev + 1, steps.length - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  const prevStep = () => { setStep((prev) => Math.max(prev - 1, 0)); window.scrollTo({ top: 0, behavior: "smooth" }); };

  useEffect(() => {
    track("apply_start");
  }, []);

  const onSubmit = (data: FormValues) => {
    submitLead.mutate(
      { data: { source: "apply", fields: data } },
      {
        onSuccess: () => { track("apply_submit"); setIsSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); },
        onError: () => {
          toast({ variant: "destructive", title: "Error submitting application", description: "Please try again later." });
        },
      }
    );
  };

  const getFieldsForStep = (stepIndex: number) => {
    switch (stepIndex) {
      case 0: return ["firstName", "lastName", "email", "phone", "companyName", "role", "website"];
      case 1: return ["operatorType", "industry", "industryOther", "locationsOpen", "description"];
      case 2: return ["openingsNext12Months", "markets", "timelineNextOpening", "biggestObstacle"];
      case 3: return ["successfulOpeningDefinition", "knowBreakeven", "breakevenNumber", "avgMonthlyBurn"];
      case 4: return ["currentMarketingApproach", "crmInUse", "dedicatedSalesTeam", "pastPrelaunchExperience"];
      case 5: return ["budgetReadiness", "decisionTimeline", "howHeardAboutUs", "anythingElse"];
      default: return [];
    }
  };

  if (isSubmitted) {
    const calendarUrl = import.meta.env.VITE_GHL_CALENDAR_URL;
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
        <Layout>
          <section className="py-24 min-h-screen" style={{ backgroundColor: "var(--ink)" }}>
            <div className="container mx-auto px-4 max-w-3xl text-center">
              <div
                className="rounded-3xl p-8 md:p-12 border"
                style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "rgba(43,240,166,0.15)", color: "var(--mint)" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h1
                  className="text-4xl font-bold tracking-tight mb-4"
                  style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
                >
                  Application received.
                </h1>
                <p className="text-xl mb-12" style={{ color: "var(--slate)" }}>
                  We'll be in touch within 1 business day. Book an introductory call below.
                </p>

                {calendarUrl ? (
                  <div className="h-[600px] w-full rounded-xl overflow-hidden border" style={{ borderColor: "var(--border-subtle)" }}>
                    <iframe src={calendarUrl} className="w-full h-full border-0" title="Booking calendar"></iframe>
                  </div>
                ) : (
                  <div
                    className="rounded-xl p-12 border border-dashed font-mono text-sm"
                    style={{ backgroundColor: "var(--ink)", borderColor: "var(--border-subtle)", color: "var(--slate)" }}
                  >
                    Booking calendar: set VITE_GHL_CALENDAR_URL to embed scheduling.
                  </div>
                )}

                <div className="mt-12 text-center">
                  <p className="font-medium mb-4" style={{ color: "var(--slate)" }}>
                    "We guarantee membership counts at opening."
                  </p>
                  <Link href="/">
                    <Button
                      variant="outline"
                      className="rounded-full px-8 active:scale-[0.98] transition-transform"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                    >
                      Return home
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </Layout>
      </motion.div>
    );
  }

  const industryOptions = ["Boutique Fitness", "Wellness and Recovery", "Beauty and Personal Care", "Health Services", "Food and Beverage", "Other"];
  const selectedIndustry = form.watch("industry");
  const knowBreakeven = form.watch("knowBreakeven");

  const pillBase = "px-5 py-3 rounded-full border text-sm font-semibold transition-all cursor-pointer";
  const pillActive = { borderColor: "var(--mint)", backgroundColor: "rgba(43,240,166,0.12)", color: "var(--bone)" } as React.CSSProperties;
  const pillInactive = { borderColor: "var(--border-subtle)", backgroundColor: "var(--ink)", color: "var(--slate)" } as React.CSSProperties;


  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <Layout>
        <section className="py-24 min-h-screen" style={{ backgroundColor: "var(--ink)" }}>
          <div className="container mx-auto px-4 max-w-3xl">
            <div
              className="mb-8 rounded-2xl border px-6 py-4 text-center"
              style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}
            >
              <BookCallLink
                placement="apply_banner"
                className="font-semibold underline-offset-4 hover:underline"
                style={{ color: "var(--mint)" }}
              >
                {CTA_MICROCOPY_APPLY}
              </BookCallLink>
            </div>

            <div className="mb-12">
              <h1
                className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
                style={{ fontFamily: "var(--app-font-display)", color: "var(--bone)" }}
              >
                Apply to work with Revryze
              </h1>
              <p className="text-xl mb-2" style={{ color: "var(--slate)" }}>
                The first step to opening with paying members, guaranteed.
              </p>
              <p className="text-base" style={{ color: "var(--slate)" }}>
                Thirty seconds to start. We only take locations we believe will hit the number, so this helps us both.
              </p>
            </div>

            <div className="rounded-3xl p-6 md:p-10 border" style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
              {/* Progress */}
              <div className="mb-10">
                <div className="flex justify-between text-sm font-bold mb-2 tracking-widest uppercase" style={{ color: "var(--slate)" }}>
                  <span>Step {step + 1} of {steps.length}</span>
                  <span style={{ color: "var(--bone)" }}>{steps[step].title}</span>
                </div>
                <div className="h-2 w-full rounded-full overflow-hidden" style={{ backgroundColor: "var(--border-subtle)" }}>
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: "var(--mint)" }}
                    initial={{ width: `${(step / steps.length) * 100}%` }}
                    animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="firstName" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>First name *</FormLabel>
                              <FormControl><Input placeholder="Jane" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="lastName" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Last name *</FormLabel>
                              <FormControl><Input placeholder="Doe" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Work email *</FormLabel>
                              <FormControl><Input placeholder="jane@brand.com" type="email" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="phone" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Phone number *</FormLabel>
                              <FormControl><Input placeholder="(555) 123-4567" type="tel" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField control={form.control} name="companyName" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Brand / company name *</FormLabel>
                              <FormControl><Input placeholder="Acme Fitness" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="role" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Role / title *</FormLabel>
                              <FormControl><Input placeholder="Owner, Franchisee, VP of Development..." {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="website" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Website URL (optional)</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <FormField control={form.control} name="operatorType" render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel style={{ color: "var(--bone)" }}>Operator type *</FormLabel>
                            <FormControl>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {["Franchisee", "Franchisor", "Independent operator", "Other"].map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => { field.onChange(item); field.onBlur(); }}
                                    className="px-5 py-4 rounded-xl border text-left font-semibold transition-all"
                                    style={field.value === item ? pillActive : pillInactive}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        <FormField control={form.control} name="industry" render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel style={{ color: "var(--bone)" }}>Industry *</FormLabel>
                            <FormControl>
                              <div className="flex flex-wrap gap-3">
                                {industryOptions.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => { field.onChange(item); field.onBlur(); }}
                                    className={pillBase}
                                    style={field.value === item ? pillActive : pillInactive}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        {selectedIndustry === "Other" && (
                          <FormField control={form.control} name="industryOther" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>Please specify *</FormLabel>
                              <FormControl><Input placeholder="..." {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        )}

                        <FormField control={form.control} name="locationsOpen" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Locations currently open *</FormLabel>
                            <FormControl><Input type="number" placeholder="0" {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <FormField control={form.control} name="openingsNext12Months" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Planned openings in the next 12 months *</FormLabel>
                            <FormControl><Input type="number" placeholder="4" {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="markets" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Target markets / locations *</FormLabel>
                            <FormControl><Input placeholder="e.g. Austin TX, Dallas TX" {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="timelineNextOpening" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Timeline to next opening *</FormLabel>
                            <FormControl>
                              <Select onValueChange={(v) => { field.onChange(v); field.onBlur(); }} defaultValue={field.value}>
                                <SelectTrigger className="h-12" style={inputStyle}><SelectValue placeholder="Select a timeline" /></SelectTrigger>
                                <SelectContent style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
                                  {["0-3", "3-6", "6-9", "9-12", "12+"].map((v) => (
                                    <SelectItem key={v} value={v} style={{ color: "var(--bone)" }}>{v} months</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="biggestObstacle" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Biggest obstacle to your growth (optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Construction delays, funding, lead gen, sales talent..."
                                {...field}
                                className="min-h-[100px]"
                                style={inputStyle}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <FormField control={form.control} name="knowBreakeven" render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel style={{ color: "var(--bone)" }}>Do you know your break-even member number? *</FormLabel>
                            <FormControl>
                              <div className="flex flex-col gap-3">
                                {["Yes, we know our number", "Rough idea", "No, we haven't modeled this"].map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => { field.onChange(item); field.onBlur(); }}
                                    className="px-5 py-4 rounded-xl border text-left font-semibold transition-all"
                                    style={field.value === item ? pillActive : pillInactive}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        {(knowBreakeven === "Yes, we know our number" || knowBreakeven === "Rough idea") && (
                          <FormField control={form.control} name="breakevenNumber" render={({ field }) => (
                            <FormItem>
                              <FormLabel style={{ color: "var(--bone)" }}>What is that number (members)? *</FormLabel>
                              <FormControl><Input type="number" placeholder="150" {...field} className="h-12" style={inputStyle} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        )}

                        <FormField control={form.control} name="avgMonthlyBurn" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Estimated average monthly fixed costs ($) *</FormLabel>
                            <FormControl><Input type="number" placeholder="35000" {...field} className="h-12" style={inputStyle} /></FormControl>
                            <p className="text-xs" style={{ color: "var(--slate)" }}>Rent, debt service, skeleton payroll, insurance, etc.</p>
                            <FormMessage />
                          </FormItem>
                        )} />

                        <FormField control={form.control} name="successfulOpeningDefinition" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>What does a successful opening look like to you?</FormLabel>
                            <FormControl>
                              <Textarea placeholder="e.g. 200 members signed before doors open..." {...field} className="min-h-[100px]" style={inputStyle} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                        <FormField control={form.control} name="dedicatedSalesTeam" render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel style={{ color: "var(--bone)" }}>Do you have a dedicated sales team? *</FormLabel>
                            <FormControl>
                              <div className="flex flex-wrap gap-3">
                                {["Yes", "No", "Building one"].map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => { field.onChange(item); field.onBlur(); }}
                                    className={pillBase}
                                    style={field.value === item ? pillActive : pillInactive}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="currentMarketingApproach" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Current prelaunch marketing approach</FormLabel>
                            <FormControl><Input placeholder="Facebook ads, local agency, flyers..." {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="crmInUse" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>What CRM do you use?</FormLabel>
                            <FormControl><Input placeholder="Mindbody, Mariana Tek, ClubReady..." {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="pastPrelaunchExperience" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Have you run a prelaunch before? How did it go?</FormLabel>
                            <FormControl><Textarea placeholder="..." {...field} className="min-h-[100px]" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}

                    {step === 5 && (
                      <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <FormField control={form.control} name="budgetReadiness" render={({ field }) => (
                          <FormItem className="space-y-3">
                            <FormLabel style={{ color: "var(--bone)" }}>We operate on a flat fee, not a percentage of ad spend. Is capital allocated for the prelaunch? *</FormLabel>
                            <FormControl>
                              <div className="grid grid-cols-1 gap-3">
                                {["Yes, we have a budget allocated", "We are finalizing financing", "No, we are still raising capital"].map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => { field.onChange(item); field.onBlur(); }}
                                    className="px-5 py-4 rounded-xl border text-left font-semibold transition-all"
                                    style={field.value === item ? pillActive : pillInactive}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        <FormField control={form.control} name="decisionTimeline" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Timeline to choose a prelaunch partner *</FormLabel>
                            <FormControl>
                              <Select onValueChange={(v) => { field.onChange(v); field.onBlur(); }} defaultValue={field.value}>
                                <SelectTrigger className="h-12" style={inputStyle}><SelectValue placeholder="Select a timeline" /></SelectTrigger>
                                <SelectContent style={{ backgroundColor: "var(--carbon)", borderColor: "var(--border-subtle)" }}>
                                  {[["ASAP", "ASAP"], ["1-3", "1-3 months"], ["3-6", "3-6 months"], ["Just researching", "Just researching"]].map(([v, l]) => (
                                    <SelectItem key={v} value={v} style={{ color: "var(--bone)" }}>{l}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        <FormField control={form.control} name="howHeardAboutUs" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>How did you hear about Revryze?</FormLabel>
                            <FormControl><Input placeholder="Referral, LinkedIn, Google..." {...field} className="h-12" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />

                        <FormField control={form.control} name="anythingElse" render={({ field }) => (
                          <FormItem>
                            <FormLabel style={{ color: "var(--bone)" }}>Anything else we should know?</FormLabel>
                            <FormControl><Textarea placeholder="..." {...field} className="min-h-[100px]" style={inputStyle} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Footer controls */}
                  <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderColor: "var(--border-subtle)" }}>
                    <div className="w-full sm:w-auto">
                      {step > 0 && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={prevStep}
                          className="w-full sm:w-auto h-12 px-6 rounded-full font-bold active:scale-[0.98] transition-transform"
                          style={{ borderColor: "var(--border-subtle)", color: "var(--bone)", backgroundColor: "transparent" }}
                        >
                          Back
                        </Button>
                      )}
                    </div>
                    <div className="w-full sm:w-auto">
                      {step < steps.length - 1 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="w-full sm:w-auto h-12 px-8 rounded-full font-bold active:scale-[0.98] transition-transform"
                          style={{ backgroundColor: "var(--bone)", color: "var(--ink)" }}
                        >
                          Next step
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={submitLead.isPending}
                          className="w-full sm:w-auto h-12 px-10 rounded-full font-bold text-lg active:scale-[0.98] transition-transform"
                          style={{ backgroundColor: "var(--mint)", color: "#000" }}
                        >
                          {submitLead.isPending ? "Submitting..." : "Submit application"}
                        </Button>
                      )}
                    </div>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </section>
      </Layout>
    </motion.div>
  );
}
