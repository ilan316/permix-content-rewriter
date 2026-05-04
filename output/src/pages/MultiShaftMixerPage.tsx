import React from "react";

export default function MultiShaftMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Paste Mixers</p>
          <h1 className="text-4xl font-bold mb-4">Multi-Shaft Mixer</h1>
          <p className="text-slate-300 text-lg">Integrated multi-technology paste processing systems for wide-viscosity-range formulations.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Multi-shaft mixers combine two or more independent mixing mechanisms within a single jacketed vessel, enabling continuous processing of materials that undergo substantial viscosity changes during a single batch cycle. By simultaneously operating high-speed disperser shafts alongside low-speed anchor or planetary agitators, these systems deliver controlled shear, bulk material movement, and vessel wall sweep without requiring intermediate transfers or equipment changes. They are engineered for demanding paste, adhesive, coating, and slurry applications where no single mixing principle is sufficient to achieve the required product quality.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Multi-Shaft Mixer</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Advanced Engineering • Consistent Performance • Precision Construction • Competitive Pricing • Comprehensive Warranty Coverage</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a multi-shaft mixer?</h3>
            <p className="text-slate-600 leading-relaxed">A multi-shaft mixer is an industrial paste processing system that integrates multiple mixing technologies within a single vessel. The most common configuration pairs a high-speed disperser shaft with one or more low-speed anchor or planetary agitators operating simultaneously. This arrangement enables manufacturers to process formulations that transition through a wide viscosity range within a single batch, while maintaining independent control over shear intensity, bulk flow, wall sweep, temperature, and entrained air. Unlike conventional single-tool mixers, multi-shaft systems are designed as complete process platforms. They handle the full processing sequence—from initial low-viscosity liquid dispersion through powder incorporation and into high-viscosity paste homogenization—without interruption, product transfer, or compromise to end-product consistency.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does multi-shaft mixing work mechanically?</h3>
            <p className="text-slate-600 leading-relaxed">Multi-shaft mixers operate by assigning distinct mechanical functions to separate shafts, all rotating concurrently within the same batch vessel. Each shaft is independently driven and speed-controlled, allowing targeted energy input based on the current processing phase. Typical shaft roles include: a high-speed disperser shaft responsible for particle wet-out, agglomerate breakdown, and dispersion; a low-speed anchor or planetary shaft that drives bulk material circulation and continuously sweeps vessel walls to prevent stagnant zones; and an optional secondary disperser or planetary shaft that provides additional shear coverage or torque capacity for particularly demanding formulations. Because each shaft operates at its own optimized speed, the system delivers the correct mechanical action to each region of the batch rather than relying on a single compromise solution.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Why are multi-shaft mixers necessary for certain applications?</h3>
            <p className="text-slate-600 leading-relaxed">Multi-shaft mixers were developed to address a fundamental limitation in paste processing: most formulations do not maintain a constant viscosity from batch start to finish. A material may begin as a low-viscosity liquid requiring efficient powder incorporation, then transition to a mid-range paste requiring shear-driven dispersion, and finally reach a high-viscosity state requiring significant torque for homogenization. Single-tool mixers are optimized for a narrow viscosity window and cannot effectively serve all three stages. Multi-shaft mixers are specifically engineered for conditions where liquids must initially accept dry powders efficiently, viscosity rises substantially as processing continues, both high shear and high torque are required at different points in the cycle, and thermal and air content management must be maintained throughout. In these scenarios, single-shaft equipment produces inferior dispersion quality, extended cycle times, or incomplete homogenization.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What materials are commonly processed in multi-shaft mixers?</h3>
            <p className="text-slate-600 leading-relaxed">Multi-shaft mixers are well suited to formulations with broad rheological profiles—products that begin in a liquid or low-viscosity state and develop into pastes or gels during processing. Common application areas include: structural adhesives and sealants; battery electrode slurries and electrochemical pastes; industrial paints, protective coatings, and printing inks; cosmetic creams, topical gels, and emulsified personal care products; specialty chemical pastes and reactive compound formulations; and food-grade pastes, spreads, and compound bases. These materials share the characteristic of requiring dispersion-level shear early in the batch and paste-handling torque toward the end—a combination that multi-shaft systems are purpose-built to deliver.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does a multi-shaft mixer compare to other paste mixer types?</h3>
            <p className="text-slate-600 leading-relaxed">Each paste mixer type is optimized for a specific rheological range or processing function. High-speed dispersers generate intensive shear suitable for low-to-medium viscosity dispersion but provide no bulk material movement. Double planetary mixers deliver high torque and thorough coverage for medium-to-high viscosity pastes but offer limited high-shear dispersion capability. Sigma blade mixers are designed for extremely stiff, dough-like masses that require intensive kneading. Multi-shaft mixers occupy a unique position by integrating high-speed dispersion, controlled bulk flow, and continuous wall sweep within one vessel. They are selected when the formulation requires capabilities from more than one of these mixing principles, and when processing in separate equipment would introduce unacceptable inefficiencies, contamination risk, or product quality variation. They are not simply planetary mixers with an additional shaft—they function as unified process integration systems designed to consolidate multiple batch steps into a single, controlled operation.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our process engineering team to evaluate your formulation requirements and determine the appropriate multi-shaft mixer configuration for your application.</p>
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
