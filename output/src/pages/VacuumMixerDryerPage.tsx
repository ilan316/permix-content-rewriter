import React from "react";

export default function VacuumMixerDryerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">Vacuum Mixer &amp; Dryer Systems</h1>
          <p className="text-slate-300 text-lg">Integrated batch processing systems combining mechanical mixing, vacuum drying, and thermal conditioning in a single sealed vessel.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Vacuum mixer and dryer systems consolidate multiple unit operations—blending, drying, solvent recovery, and thermal control—into one enclosed process vessel, eliminating intermediate material transfers and reducing contamination risk. By operating under reduced pressure, these systems enable moisture and solvent removal at significantly lower temperatures than conventional atmospheric drying, preserving product integrity for heat-sensitive and hygroscopic materials. The vacuum mixing and drying capability is engineered as a configurable platform option applicable across a broad range of powder mixer designs.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Vacuum Mixing and Drying — System Overview</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Vacuum mixer and dryer systems are designed to perform mixing, vacuum drying, and optional heating or cooling within a single pressure-rated vessel. Rather than routing material through separate processing stages, the sealed design allows operators to execute blending, moisture removal, and product conditioning in one contained environment under fully controlled conditions.</p>
          <p className="text-slate-600 leading-relaxed mb-4">Vacuum mixing and drying capability is not restricted to a single mixer geometry. It is available as a configurable option across multiple mixer platforms, including:</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Ribbon mixers</li>
            <li>Paddle mixers (horizontal and vertical)</li>
            <li>Plow mixers</li>
            <li>Conical screw mixers</li>
            <li>Double cone mixers</li>
            <li>V-blenders</li>
            <li>3-D mixers</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">This design approach allows process engineers to first select the mixing mechanism best suited to their material characteristics, then apply vacuum drying capability without altering the fundamental mixing performance.</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Are Vacuum Mixers and Dryers?</h3>
            <p className="text-slate-600 leading-relaxed">Vacuum mixers and dryers are sealed batch processing systems engineered to perform mixing, drying, and optional thermal conditioning within a single pressure-rated vessel. Rather than transferring product between a mixer, a dryer, and a conditioning unit, these systems allow manufacturers to blend powders and liquids, extract moisture or solvents under reduced pressure, and bring the product to final condition—all without opening the vessel. The vacuum mixing and drying configuration is available across multiple mixer platform types, including ribbon mixers, paddle mixers (horizontal and vertical), plow mixers, conical screw mixers, double cone mixers, V-blenders, and 3-D mixers. This flexibility allows engineers to select the appropriate mixing mechanism for their specific material behavior and layer vacuum drying on top without compromising mixing performance or requiring a separate machine.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How Does Vacuum Mixing and Drying Work?</h3>
            <p className="text-slate-600 leading-relaxed">Vacuum mixer and dryer systems function by integrating three controlled process forces within a single sealed vessel. First, mechanical mixing is provided by the selected mixer type—whether a ribbon, paddle, plow, or other agitator geometry—delivering uniform blending of powders, liquids, or paste-form materials. Second, a vacuum environment is established by reducing internal pressure, which lowers the boiling point of water and organic solvents, enabling evaporation to occur at temperatures well below atmospheric boiling points. Third, optional thermal control is provided through heating or cooling jackets integrated into the vessel wall, allowing operators to accelerate drying rates or protect thermally sensitive compounds from degradation. Under these combined conditions, moisture and solvent are extracted gently and uniformly, reducing processing time while maintaining product quality.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Process Advantages Does Vacuum Operation Provide?</h3>
            <p className="text-slate-600 leading-relaxed">Operating under vacuum fundamentally changes how materials respond to heat and moisture removal during processing. The primary process effects of vacuum operation include accelerated evaporation at reduced temperatures, minimized oxidation and thermal degradation of active compounds, more uniform drying throughout the batch, improved solvent recovery through condensate collection, and a reduction in the total number of processing steps required. These characteristics make vacuum mixing and drying particularly well suited for heat-sensitive active ingredients, hygroscopic powders, regulated pharmaceutical or chemical intermediates, and materials that require solvent recovery for environmental or cost-containment reasons.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Can Vacuum Drying Be Applied Across Different Mixer Types?</h3>
            <p className="text-slate-600 leading-relaxed">Yes. Vacuum drying capability is engineered as a system-level option rather than a feature locked to a single mixer geometry. This means process engineers can first identify the mixer type that best matches their material's flow behavior, particle characteristics, and blending requirements, and then incorporate vacuum drying without requiring a fundamentally different machine. The same vacuum drying configuration can be scaled from laboratory to full production scale using consistent process principles. In addition, mixing, drying, and thermal conditioning can all be executed within the same vessel, reducing equipment footprint, material handling steps, and cross-contamination risk.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Are the Typical Applications for Vacuum Mixer and Dryer Systems?</h3>
            <p className="text-slate-600 leading-relaxed">Vacuum mixer and dryer systems are used across a range of industries and processing scenarios where standard atmospheric drying is insufficient or unsuitable. Common applications include blending powders with liquid binders or organic solvents prior to drying, drying wet powder cakes or slurries following filtration or washing, removing residual moisture after coating or granulation operations, recovering solvents under controlled vacuum and temperature conditions, preventing oxidation during the processing of reactive or sensitive compounds, and minimizing product handling and exposure between processing stages. Throughout all of these operations, temperature, pressure, and agitation rate remain under independent operator control.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our process engineering team to specify the correct mixer platform and vacuum drying configuration for your application.</p>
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
