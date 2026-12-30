import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import {
  Wrench,
  CalendarClock,
  UserCheck,
  Compass,
  ArrowRight,
  ShieldCheck,
  Receipt,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'How It Works | FixMate',
  description:
    'Learn how FixMate connects you with verified local technicians in four simple steps—from choosing a service to live repair tracking and warranty-backed completion.',
};

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Choose a Service',
    description:
      'Browse transparent BDT rate cards across Plumbing, Electrical, AC Repair, Appliance Repair, Painting, Cleaning, Carpentry, and Smart Home setup.',
    detail: 'Upfront inspection and labor fees shown before you book',
    icon: Wrench,
    accentClass: 'bg-primary-100 text-primary-700 border-primary-200',
  },
  {
    number: '02',
    title: 'Describe the Issue & Select a Schedule',
    description:
      'Share a short title, problem details, and optional photos, then pick your preferred date, arrival window (or emergency dispatch), and address.',
    detail: 'Guided 5-step booking wizard with instant cost summary',
    icon: CalendarClock,
    accentClass: 'bg-sky-100 text-sky-700 border-sky-200',
  },
  {
    number: '03',
    title: 'Get Matched with a Verified Technician',
    description:
      'Your confirmed request enters the dispatch queue where an ID-checked, trade-verified specialist is assigned or claims your job.',
    detail: 'Only verified professionals with active availability can be dispatched',
    icon: UserCheck,
    accentClass: 'bg-amber-100 text-amber-700 border-amber-200',
  },
  {
    number: '04',
    title: 'Track the Repair Through Completion',
    description:
      'Follow real-time status updates from On the Way to Arrived, Repair In Progress, and Completed—then get your digital receipt and warranty.',
    detail: 'Includes itemized receipt, warranty code, and 1–5 star review',
    icon: Compass,
    accentClass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-navy-50/40">
      <Navbar />

      {/* Header */}
      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest block">
            Simple, Transparent Home Repair
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            How It Works
          </h1>
          <p className="text-sm sm:text-base text-navy-300 max-w-2xl mx-auto leading-relaxed">
            From selecting a service with upfront BDT pricing to tracking your verified technician through job completion, FixMate keeps every step clear and accountable.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className="px-7 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-primary-600/25 transition inline-flex items-center gap-2"
            >
              <span>Browse Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/customer/book-service"
              className="px-7 py-3.5 bg-navy-900 hover:bg-navy-800 text-white font-bold text-sm rounded-xl border border-navy-700 transition inline-flex items-center gap-2"
            >
              <span>Start Booking Wizard</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Four-Step Customer Journey */}
      <section className="py-16 sm:py-20 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider block">
              Customer Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 tracking-tight">
              Four Steps from Request to Verified Repair
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {JOURNEY_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white rounded-3xl border border-navy-100 p-7 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${step.accentClass}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-2xl font-black text-navy-200 tracking-tight">
                        Step {step.number}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-navy-900">{step.title}</h3>
                      <p className="text-sm text-navy-600 mt-2 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-navy-100 flex items-center gap-2 text-xs font-semibold text-navy-500">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{step.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* What You Receive After Completion */}
          <div className="bg-white rounded-3xl border border-navy-100 p-8 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-navy-900 text-sm">Verified Workmanship</h4>
                <p className="text-xs text-navy-500 mt-1">
                  Technicians record repair details, parts installed, and warranty duration before closing a job.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-navy-900 text-sm">Digital Receipt & Warranty</h4>
                <p className="text-xs text-navy-500 mt-1">
                  Every completed booking generates a printable BDT receipt and an active warranty code.
                </p>
              </div>
            </div>

            <div className="flex md:justify-end">
              <Link
                href="/services"
                className="w-full md:w-auto px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm rounded-xl shadow-md transition inline-flex items-center justify-center gap-2"
              >
                <span>Browse Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
