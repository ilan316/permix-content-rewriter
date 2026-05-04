import React from "react";

export default function DrumMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">PerMix Drum Mixer – Industrial Powder &amp; Granule Mixing</h1>
          <p className="text-slate-300 text-lg">Roller-driven drum mixing systems for powder and granule homogenization across multiple industries.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The PerMix Drum Mixer is a robust, roller-based mixing system designed for the homogenization of dry powders and granulated materials. Comprising a motorized drive unit with a roll-on/roll-off loading ramp, the system accommodates standard industrial drums ranging from 50L to 200L. It is engineered for applications spanning the chemical, pharmaceutical, food processing, plastics, and textile industries.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">PerMix Drum Mixer</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Superior Innovation • Consistent Performance • Proven Quality • Competitive Pricing • Industry-Leading Warranty</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is the PerMix Drum Mixer?</h3>
            <p className="text-slate-600 leading-relaxed">The PerMix Drum Mixer is a component of the PerMix powder mixers product line. It consists of a motorized drive unit paired with a roll-on/roll-off loading ramp, enabling efficient mixing, homogenizing, and blending of powdered or granulated materials. The system is designed for use across the plastics, chemical, pharmaceutical, food and beverage, textile, and leather industries.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the PerMix Drum Mixer operate?</h3>
            <p className="text-slate-600 leading-relaxed">The PerMix PDR Series Drum Mixer operates via a drive unit consisting of a motor coupled to a worm gearbox, which drives two parallel shafts fitted with four support rollers mounted on a rigid machine base with an integrated loading ramp. A metal hoop secures the mixing drum — filled with powder or granulated material — and holds it firmly in place using a belt fastened with two locking hooks. The drum rotates on the rollers, generating the tumbling motion required for thorough blending. Compatible drums include standard industrial containers with capacities from 50L to 200L, as well as custom-geometry drums.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the key features and available options for the Drum Mixer?</h3>
            <p className="text-slate-600 leading-relaxed">The PerMix Drum Mixer offers the following features and options: intensive mixing action with optional internal paddle baffles installed inside the drum; suitability for frequent material changeovers since the transport container also serves as the mixing vessel; elimination of exposure risks when handling dusty or toxic substances; use of the securing hoop for drum transportation; straightforward swapping of mixing containers without the need for drum hoists or cradles; easy access for container cleaning; and availability in GMP-compliant configuration for regulated industries.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the technical specifications of the Drum Mixer?</h3>
            <p className="text-slate-600 leading-relaxed">Detailed technical specifications for the PerMix PDR Series Drum Mixer — including motor power ratings, roller dimensions, drum capacity range, rotational speed, and overall machine footprint — are available upon request. PerMix offers eight standard size configurations to suit varying production volumes and drum formats.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What industries and materials is the Drum Mixer suited for?</h3>
            <p className="text-slate-600 leading-relaxed">The PerMix Drum Mixer is designed for a broad range of materials across multiple industries. In the food and beverage sector, it handles breakfast cereals, enzymes, flavor compounds, herbs, minerals, nutraceuticals, seasonings, spices, tea blends, tobacco, and vitamin mixtures. In the chemical sector, it processes agrochemicals, ceramic powders, detergents, pharmaceutical drugs, dyestuffs, leather auxiliary agents, metal powders, pigments, plastic granules, plastic pellets, plastic powders, and textile auxiliaries. In the pharmaceutical sector, it is suited for active pharmaceutical ingredients, biological solids, carcinogenic substances, concentrated active compounds, generic formulations, intermediate products, sterile materials, and toxic substances.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our engineering team to discuss drum size configurations, GMP options, and custom drum compatibility for your specific process requirements.</p>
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
