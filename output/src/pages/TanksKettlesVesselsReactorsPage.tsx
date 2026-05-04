import React from "react";

export default function TanksKettlesVesselsReactorsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Liquid Mixers</p>
          <h1 className="text-4xl font-bold mb-4">Industrial Tanks, Kettles, Vessels &amp; Reactors</h1>
          <p className="text-slate-300 text-lg">ASME-certified pressure vessels and process containment equipment engineered for demanding industrial applications.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">PerMix designs and manufactures a comprehensive range of tanks, kettles, vessels, and reactors constructed in accordance with ASME pressure vessel codes and standards. Each unit is built to precise engineering tolerances to ensure structural integrity, process reliability, and long-term operational safety. Available configurations accommodate a broad spectrum of process requirements including elevated pressure, vacuum, thermal control, and chemically aggressive media.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">PerMix Process Vessels: Tanks, Kettles, Reactors &amp; Pressure Vessels</h2>
          <p className="text-slate-600 leading-relaxed mb-4">PerMix process containment equipment is engineered to meet the rigorous demands of chemical, pharmaceutical, food, and industrial processing environments. All vessels are fabricated to ASME Section VIII standards and carry full ASME certification where required.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Advanced engineering design utilizing current ASME pressure vessel codes</li>
            <li>High-performance construction materials selected for process compatibility and durability</li>
            <li>Precision fabrication and quality assurance at every production stage</li>
            <li>Competitive pricing without compromise to technical specification or build quality</li>
            <li>Industry-leading warranty coverage supporting long-term asset reliability</li>
          </ul>

      </section>

        {/* FAQ */}


        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Submit your process parameters and vessel specifications to our engineering team for a detailed technical proposal.</p>
          <a
            href="/contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </div>
  );
}
