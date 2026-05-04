import React from "react";

export default function MicroPulverizersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Mills</p>
          <h1 className="text-4xl font-bold mb-4">Micro Pulverizers</h1>
          <p className="text-slate-300 text-lg">Compact mechanical grinding systems engineered for precise reduction of granular materials to fine, micron-range powders.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Micro pulverizers are high-efficiency mechanical mills designed to reduce granular feed materials into controlled, fine powder fractions through advanced impact and attrition grinding mechanisms. Built for compact integration into existing process lines, these machines deliver repeatable particle size distributions across a broad spectrum of industrial materials. Their versatility and precision make them a standard solution in pharmaceutical, chemical, food processing, and mineral industries.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Micro Pulverizers</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Superior Engineering • Consistent Performance • Robust Construction • Competitive Pricing • Comprehensive Warranty Coverage</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Micro Pulverizers – Overview</h3>
            <p className="text-slate-600 leading-relaxed">This section provides a technical overview of micro pulverizer technology, covering the operational principles, design characteristics, and processing capabilities that make these machines a reliable choice for fine particle size reduction across multiple industrial sectors.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a Micro Pulverizer?</h3>
            <p className="text-slate-600 leading-relaxed">A micro pulverizer is a mechanical size-reduction unit that processes granular or coarse bulk materials into fine powders at the micron scale. The machine employs precision grinding components — such as rotating hammers, screens, or disc assemblies — to achieve uniform particle dimensions, making it suitable for demanding processing requirements in pharmaceutical, chemical, food, and mineral applications.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the Key Features of Micro Pulverizers?</h3>
            <p className="text-slate-600 leading-relaxed">Precision Grinding: Micro pulverizers are designed to produce consistent, uniform particle size distributions, ensuring repeatable end-product quality across production runs. Material Versatility: The machines are capable of processing a wide variety of materials including active pharmaceutical ingredients, chemical compounds, food commodities, and industrial minerals. Compact Footprint: The space-efficient mechanical layout allows for straightforward incorporation into existing production environments without requiring significant floor space modifications.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Industries and Applications Use Micro Pulverizers?</h3>
            <p className="text-slate-600 leading-relaxed">Pharmaceutical Manufacturing: Micro pulverizers are used to reduce active drug substances to specified particle sizes, directly influencing bioavailability and dosage uniformity. Food Processing: These mills process spices, grains, and other food-grade materials to achieve uniform granulometry, improving product consistency, flavor release, and texture. Chemical Processing: Fine powder production via micro pulverization supports downstream chemical reactions, blending operations, and formulation processes. Mineral Processing: Mining and mineral operations utilize micro pulverizers to reduce ore and mineral feed materials to fine powder for extraction, separation, and further refining stages.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the Advantages and Available Options?</h3>
            <p className="text-slate-600 leading-relaxed">Enhanced Process Efficiency: By delivering consistent target particle sizes with minimal overgrinding, micro pulverizers reduce material waste and improve overall process control. Cost-Effective Operation: The ability to handle diverse material types within a single machine eliminates the capital and maintenance costs associated with operating multiple specialized size-reduction units. Improved End-Product Quality: The controlled grinding action of micro pulverizers yields homogeneous particle size distributions that meet rigorous quality specifications required across regulated and non-regulated industries.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our engineering team to discuss material specifications, throughput requirements, and the appropriate micro pulverizer configuration for your process.</p>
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
