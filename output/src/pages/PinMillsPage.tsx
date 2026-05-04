import React from "react";

export default function PinMillsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Mills</p>
          <h1 className="text-4xl font-bold mb-4">Pin Mills – Precision Size Reduction Equipment</h1>
          <p className="text-slate-300 text-lg">High-efficiency pin mill systems engineered for controlled particle size reduction across demanding industrial applications.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Pin mills are robust, high-speed grinding machines designed to reduce a wide range of materials to precise, uniform particle sizes through the mechanical action of intermeshing pin arrays. Suitable for dry powders, granules, and friable solids, these mills offer consistent throughput with minimal thermal impact on processed material. Their straightforward mechanical design supports reliable continuous operation across pharmaceutical, food processing, and chemical manufacturing environments.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Pin Mills Overview</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Engineered for Performance • Consistent Quality • Competitive Pricing • Comprehensive Warranty Coverage • Process Reliability</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a Pin Mill and how does it work?</h3>
            <p className="text-slate-600 leading-relaxed">A pin mill is an industrial size-reduction machine that uses two concentrically arranged disc assemblies fitted with rows of hardened pins. As the rotor spins at high velocity, material fed into the grinding chamber is subjected to repeated impact and shear forces between the intermeshing pin rows. This action fractures particles down to the target size range with a high degree of uniformity. The gap spacing and rotational speed can be adjusted to control the fineness of the final product.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the primary technical features and operational advantages of pin mills?</h3>
            <p className="text-slate-600 leading-relaxed">Precision Particle Sizing: The pin configuration and rotor speed can be tuned to deliver consistent, repeatable particle size distributions suitable for strict specification requirements in pharmaceutical and specialty chemical production. Material Versatility: Pin mills are capable of processing a broad spectrum of materials including dry food ingredients, mineral powders, agrochemicals, and polymer granules, adapting to varying feed characteristics. Low Heat Generation: The short residence time within the grinding zone limits frictional heat buildup, protecting thermally sensitive materials from degradation during processing. Reduced Maintenance Demand: The mechanical simplicity of pin mill construction minimizes wear-related maintenance intervals, lowering total cost of ownership and supporting higher operational availability.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">In which industries and processes are pin mills commonly used?</h3>
            <p className="text-slate-600 leading-relaxed">Pharmaceutical Manufacturing: Pin mills are widely used to mill active pharmaceutical ingredients (APIs) and excipients to controlled particle size specifications required for tablet formulation, capsule filling, and inhalation drug products. Food Processing: Applications include the milling of spices, sugar, salt, starch, and powdered food additives, where consistent granulometry directly influences product texture, flowability, and blend uniformity. Chemical Production: Pin mills support the reduction of inorganic and organic compounds, pigments, and catalyst materials, ensuring batch-to-batch uniformity in downstream processing stages.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What materials can be processed in a pin mill?</h3>
            <p className="text-slate-600 leading-relaxed">Pin mills are suitable for processing a wide variety of dry, free-flowing materials. Common feed materials include food-grade powders such as spices, grains, and sugars; pharmaceutical actives and excipients; mineral and inorganic compounds; agricultural chemicals; and certain polymers or resins. Materials should generally be dry and non-fibrous to ensure effective pin-impact comminution. Sticky, cohesive, or high-moisture materials may require pre-conditioning or alternative milling technology.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What particle size range can a pin mill achieve?</h3>
            <p className="text-slate-600 leading-relaxed">Depending on rotor speed, pin geometry, and feed material characteristics, pin mills are capable of producing output particle sizes typically in the range of 50 to 800 microns. Finer output grades can be achieved with higher rotor speeds and tighter pin clearances, while coarser products result from reduced rotor speed or wider pin spacing. For ultra-fine milling requirements below 50 microns, downstream classification or alternative milling methods may be combined with the pin mill.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How is a pin mill cleaned and maintained between production runs?</h3>
            <p className="text-slate-600 leading-relaxed">Pin mills are generally designed for straightforward disassembly, allowing rapid access to the grinding chamber, pin discs, and housing surfaces for cleaning and inspection. Many configurations support tool-free or quick-release disc removal to minimize changeover time between product batches. Stainless steel contact parts are standard in food and pharmaceutical grades, supporting CIP (clean-in-place) or manual wet-cleaning procedures. Routine maintenance typically involves inspection of pin wear, bearing condition, and drive components at scheduled intervals defined by operating load and material abrasiveness.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our engineering team to discuss material specifications, required particle size targets, and throughput requirements for pin mill selection and configuration.</p>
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
