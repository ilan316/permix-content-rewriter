import React from "react";

export default function ChemicalSolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Solutions</p>
          <h1 className="text-4xl font-bold mb-4">PerMix Industrial Chemical Mixing Solutions</h1>
          <p className="text-slate-300 text-lg">Precision mixing technologies engineered for chemical, paint, pigment, and specialty compound manufacturing.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Since 1954, PerMix has delivered purpose-built mixing solutions to the chemical processing industry, serving manufacturers across paints, pigments, inks, cleaners, disinfectants, and aromatic compounds. Our equipment portfolio spans powder, paste, and liquid processing applications at any production scale. Whether your formulations are natural, organic, or fully synthetic, PerMix provides technically matched mixing systems to meet your specific process requirements.</p>

        {/* Sections */}
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Chemical Manufacturing &amp; Production</h3>
          <p className="text-slate-600 leading-relaxed mb-4">PerMix supports manufacturers across a broad range of chemical end-products, including household and industrial cleaners, disinfectants, fragrance compounds, aromatherapy formulations, deodorizers, paints, pigment dispersions, and printing inks. Our mixing systems are engineered to handle the full spectrum of product forms — dry powders, semi-solid pastes, and fluid liquids — ensuring consistent output quality across every category.</p>
          <p className="text-slate-600 leading-relaxed mb-4">Each application receives a technically evaluated equipment recommendation based on rheology, particle characteristics, batch volume, and process constraints.</p>

      </section>
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Ingredient Mixing &amp; Pre-Conditioning</h3>
          <p className="text-slate-600 leading-relaxed mb-4">Pre-conditioning raw materials prior to primary production is a critical step in maintaining batch uniformity and operational efficiency. PerMix offers dedicated equipment for both pre-mixing of active ingredients and long-term storage agitation to prevent material settling and degradation.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Conical Mixers: Well-suited for pre-conditioning granular, particulate, and powder-form ingredients prior to batch production, delivering thorough homogenization with minimal product attrition.</li>
            <li>Drum Mixers: Designed for continuous rotation of stored raw materials including chemical additives and specialty ingredients, maintaining suspension and preventing stratification during inventory hold periods.</li>
          </ul>

      </section>
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Mixing &amp; Blending Technologies</h3>
          <p className="text-slate-600 leading-relaxed mb-4">The chemical industry demands flexible mixing platforms capable of accommodating frequent formulation changes, variable batch sizes, and diverse material properties. PerMix maintains an extensive range of mixing technologies to serve these requirements across both development and high-volume production environments.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Paddle Mixers &amp; Plow Mixers: Engineered for high-speed blending of multi-component systems with varying particle sizes or bulk densities, providing rapid and uniform mixing cycles.</li>
            <li>Ribbon Mixers: Offer low-shear, gentle blending of fragile or shear-sensitive chemical ingredients, preserving particle integrity and preventing product degradation throughout the mixing cycle.</li>
            <li>Sigma Mixers &amp; Double Planetary Mixers: Capable of kneading, folding, and blending high-viscosity compounds and pastes, making them suitable for adhesives, sealants, and dense chemical formulations.</li>
            <li>V-Mixers &amp; Double Cone Mixers: Provide efficient tumble-blending for dry and granular materials, with optional intensifier bar attachments available for applications requiring particle size reduction or shear.</li>
            <li>Universal Vacuum Processors &amp; High Speed Dispersers: All-in-one processing units capable of mixing, dispersing, homogenizing, and degassing within a single vessel, reducing equipment footprint, labor input, and cross-contamination risk.</li>
            <li>Rapid Mixer Granulators (PDI Series): Subject powder blends to multidimensional shear flow conditions, achieving thorough granulation and homogenization within shortened processing cycles.</li>
          </ul>

      </section>
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Paints, Colorants, Concentrates &amp; Liquid Formulations</h3>
          <p className="text-slate-600 leading-relaxed mb-4">Liquid chemical formulations — including paints, pigment concentrates, colorants, and specialty liquid compounds — require mixing systems capable of maintaining stable dispersions, achieving precise color development, and handling a wide range of viscosity profiles. PerMix designs equipment configurations that adapt to evolving product specifications and production volume demands within this segment.</p>
          <p className="text-slate-600 leading-relaxed mb-4">Our systems are configured to accommodate both low-viscosity aqueous solutions and high-solids liquid dispersions, providing the processing flexibility required to remain competitive as formulation requirements evolve.</p>

      </section>
      <section className="mb-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Powder Induction &amp; Liquid Integration</h3>
          <p className="text-slate-600 leading-relaxed mb-4">Incorporating dry powders — including colorants, functional additives, and specialty chemicals — into liquid matrices presents significant processing challenges, particularly in achieving complete wetting, uniform dispersion, and avoidance of agglomeration. PerMix offers a range of equipment engineered specifically for powder-into-liquid induction in both continuous flow and batch production configurations.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Inline Emulsifiers &amp; Homogenizers: Deliver continuous or batch-mode processing with the flexibility to scale throughput as production demands increase, suitable for emulsification and fine particle dispersion in liquid systems.</li>
            <li>Powder Induction Mixers: Incorporate all functionality of the inline mixer platform with the addition of an integrated powder induction port, enabling controlled, dust-reduced bulk powder addition directly into the liquid stream.</li>
            <li>Shear Pumps: Provide variable-intensity shear processing for applications requiring rapid powder integration or precise particle and molecular size reduction at both macro and micro scales.</li>
          </ul>

      </section>

        {/* FAQ */}


        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact a PerMix process engineer to identify the optimal mixing configuration for your chemical application.</p>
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
