import React from "react";

export default function PowderInductionMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Liquid Mixers</p>
          <h1 className="text-4xl font-bold mb-4">PerMix Inline Powder Induction Mixer</h1>
          <p className="text-slate-300 text-lg">Vacuum-assisted inline powder induction systems engineered for dust-free, high-shear powder-liquid integration.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">PerMix Inline Powder Induction Mixers are purpose-built for the controlled introduction of dry powders into a continuous liquid stream under vacuum pressure, eliminating dusting, agglomeration, and manual handling inefficiencies. Utilizing an integrated high-shear inline mixing head, these systems achieve rapid powder wet-out and uniform dispersion in a single pass. Constructed to sanitary standards and compatible with CIP protocols, PerMix powder induction systems are suited for food, pharmaceutical, nutraceutical, chemical, and cosmetic processing environments.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">PerMix Powder Induction Mixer — Precise. Sanitary. Process-Ready.</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Advanced Engineering • Consistent Performance • Sanitary Construction • Competitive Pricing • Industry-Leading Warranty</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a Powder Induction Mixer and how does it work?</h3>
            <p className="text-slate-600 leading-relaxed">A powder induction mixer is an inline processing unit that uses a vacuum-driven flow path to draw dry powder ingredients directly into a moving liquid stream, bypassing the inconsistencies associated with open-vessel batch addition. The PerMix powder induction system generates a controlled low-pressure zone at the powder inlet port, pulling material from a hopper, drum, bag, or tote into the liquid flow. As powder enters the inline mixing chamber, integrated high-shear elements immediately disperse and hydrate the particles, producing a homogeneous mixture without clumping or undissolved solids. This approach significantly reduces batch cycle times compared to conventional tank-and-agitator methods, and eliminates airborne dust at the point of addition. All product-contact surfaces are manufactured from 304 or 316L stainless steel, and the unit is configured for CIP washdown between production runs. The system is available as a standalone inline unit or as part of a complete skid assembly including pumps, tanks, instrumentation, and automated controls.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the key performance advantages of PerMix Powder Induction Mixers?</h3>
            <p className="text-slate-600 leading-relaxed">PerMix powder induction mixers deliver several measurable process advantages over conventional powder addition methods. Vacuum-driven induction eliminates open-air powder transfer, reducing particulate loss, operator exposure, and environmental contamination. The integrated inline shear head ensures immediate particle dispersion and hydration upon entry into the liquid stream, preventing the formation of lumps or fish-eyes common with low-shear agitation systems. The modular skid design allows direct integration into existing production pipelines with minimal footprint impact, and optional components such as load cells, flow meters, and automated hoppers enable precise ingredient dosing and batch repeatability. All wetted components meet sanitary construction standards, and the CIP-compatible configuration minimizes cleaning downtime between product changeovers. The mechanical design incorporates a limited number of moving parts, contributing to reduced maintenance requirements and extended operational service life.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">In which industries and applications are Powder Induction Mixers used?</h3>
            <p className="text-slate-600 leading-relaxed">PerMix powder induction mixers are deployed across a broad range of processing industries where reliable, dust-free integration of dry ingredients into liquid phases is required. In food and beverage manufacturing, these systems handle starches, hydrocolloid gums, thickening agents, sucrose, protein concentrates, and flavor compounds. Pharmaceutical and nutraceutical producers utilize them for incorporating active pharmaceutical ingredients, vitamins, mineral powders, and supplement blends into liquid formulations under controlled conditions. Chemical and industrial processors apply them to the dispersion of pigments, synthetic polymers, surfactants, and specialty powders into aqueous or solvent-based carriers. In cosmetics and personal care manufacturing, the systems are used to incorporate powder phases into emulsified creams, gels, and lotions. Additional sectors served include dairy and frozen dessert production, biotechnology, paints and coatings, and adhesive manufacturing.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What configuration and accessory options are available for Powder Induction Mixers?</h3>
            <p className="text-slate-600 leading-relaxed">PerMix powder induction mixers are available in multiple configurations to accommodate diverse production requirements. A gravity-fed integrated hopper supports both manual batch loading and automated powder delivery systems. A vacuum induction wand assembly enables direct powder draw from bulk containers including drums, intermediate bulk containers, and open bags, reducing manual material handling. An inline high-shear emulsification head is available for applications requiring complete particle wet-out and fine dispersion beyond standard induction. Process connections are offered in sanitary Tri-Clamp and DIN flange formats for direct integration into hygienic piping systems. Complete turnkey skid packages can be configured with centrifugal or lobe pumps, process tanks, flow measurement devices, load cell-based weighing systems, PLC-based controls, and operator interfaces. Custom engineering is available to meet site-specific process parameters, regulatory requirements, or space constraints.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Submit your process parameters to our engineering team for a technical review and equipment quotation.</p>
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
