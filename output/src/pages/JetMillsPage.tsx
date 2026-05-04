import React from "react";

export default function JetMillsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Mills</p>
          <h1 className="text-4xl font-bold mb-4">Jet Mills – Precision Micronizing Equipment</h1>
          <p className="text-slate-300 text-lg">High-velocity compressed gas milling systems engineered for ultra-fine particle size reduction across demanding industrial applications.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">Jet mills are advanced size-reduction machines that utilize supersonic streams of compressed air or inert gas to achieve micronization of powders without the use of mechanical grinding elements. The absence of moving parts within the grinding chamber eliminates the risk of product contamination and thermal degradation, making jet mills the preferred choice for processing sensitive materials. These systems deliver tightly controlled particle size distributions, commonly in the sub-micron to 10-micron range, with high repeatability across both laboratory and production-scale operations.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Jet Mills</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Engineered for superior micronization performance, precision particle classification, and uncompromising product purity across a broad range of industrial applications.</p>

      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Operating Principle</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Jet mills function by directing high-pressure gas streams through precisely engineered nozzles into a enclosed grinding chamber. Feed material is entrained within these gas jets and subjected to repeated high-energy inter-particle collisions and wall impacts, progressively reducing particle size. An integrated dynamic or static classifier retains oversized particles within the grinding zone while allowing product meeting the target specification to exit the chamber.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Inter-particle attrition driven by opposing high-velocity gas streams</li>
            <li>Particle-to-wall impact energy for secondary size reduction</li>
            <li>Integrated classification systems to enforce precise upper particle size limits</li>
            <li>Consistent output in the sub-micron to 10-micron range with narrow size distribution</li>
          </ul>

      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Technical Advantages of Jet Milling</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Jet milling technology offers a distinct set of process advantages over conventional mechanical size-reduction methods, particularly for pharmaceutical, specialty chemical, and advanced materials applications.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Ultra-Fine Particle Output: Capable of achieving sub-micron to low-micron product grades required in pharmaceutical and advanced materials processing</li>
            <li>Thermal Neutrality: No frictional heat is generated during milling, preserving the integrity of heat-sensitive, thermolabile, or reactive materials</li>
            <li>Zero Contamination Risk: Elimination of mechanical grinding components removes any potential for metal wear particles entering the product stream</li>
            <li>Controlled Particle Size Distribution: Adjustable classifier parameters allow precise tuning of the target d50 and d90 cut points</li>
            <li>Process Scalability: Platform available from bench-scale development units through to high-throughput continuous production systems</li>
          </ul>

      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Industrial Applications</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Jet mills are deployed across a wide spectrum of industries where fine particle specifications, product purity, and process reliability are critical requirements.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Pharmaceuticals – active pharmaceutical ingredients (APIs), excipients, dry powder inhaler formulations</li>
            <li>Cosmetics – pigments, titanium dioxide, talc, mineral-based powders</li>
            <li>Food Processing – spices, flavor compounds, nutraceutical powders</li>
            <li>Specialty Chemicals – polymers, organic and inorganic pigments, flame retardant compounds</li>
            <li>Mineral Processing – talc, precipitated silica, kaolin, calcite</li>
          </ul>

      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">API Milling with Jet Mill Systems</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Active pharmaceutical ingredient (API) processing demands equipment capable of delivering consistent micronization results under strict regulatory and contamination-control requirements. Jet mills are well-suited to this application due to their enclosed grinding environment, absence of lubricated mechanical components, and full compatibility with CIP/SIP cleaning protocols.</p>
          <p className="text-slate-600 leading-relaxed mb-4">The milling process for APIs typically involves pre-conditioning of the feed material, controlled injection into the grinding chamber at defined feed rates, and continuous classification to yield product within the specified particle size specification. Process parameters including nozzle pressure, classifier speed, and feed rate are optimized during development trials and locked for validated production runs.</p>
          <ul className="list-disc list-inside space-y-1 mb-4 text-slate-600">
            <li>Compatible with potent, cytotoxic, and highly active compounds</li>
            <li>Containment options available for OEB 3–5 applications</li>
            <li>Full documentation packages available to support regulatory submissions</li>
            <li>Stainless steel product-contact surfaces with electropolished finish</li>
            <li>Designed to comply with cGMP manufacturing requirements</li>
          </ul>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a jet mill and how does it differ from conventional milling equipment?</h3>
            <p className="text-slate-600 leading-relaxed">A jet mill is a size-reduction system that micronizes powder materials using high-velocity jets of compressed air or inert gas rather than mechanical grinding elements such as blades, rollers, or balls. Because the grinding energy is delivered entirely through gas-phase particle collisions, jet mills operate without moving parts in the grinding zone. This distinguishes them from conventional mills by eliminating mechanical wear, preventing product contamination from metal particles, and generating no process heat — critical factors when handling pharmaceuticals, specialty chemicals, or heat-sensitive materials.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does a jet mill achieve particle size reduction?</h3>
            <p className="text-slate-600 leading-relaxed">Size reduction in a jet mill is achieved through the kinetic energy of accelerated gas streams. Compressed air or gas is expanded through convergent-divergent nozzles, reaching supersonic velocities within the grinding chamber. Feed particles entrained in these jets undergo repeated high-energy inter-particle collisions and secondary impacts against the chamber walls. An integrated classifier — either static or dynamic — continuously separates particles that have reached the target size from those requiring further processing, ensuring a controlled and reproducible particle size distribution at the mill outlet.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the principal process advantages of jet milling?</h3>
            <p className="text-slate-600 leading-relaxed">Jet milling offers several technically significant advantages: it produces ultra-fine particle outputs commonly in the sub-micron to 10-micron range; it introduces no thermal load to the product, which is essential for processing thermolabile, explosive, or heat-degradable substances; it eliminates contamination pathways associated with mechanical wear; it provides precise particle size control through adjustable classifier settings; and it scales from small-volume R&amp;D applications through to continuous high-capacity industrial production with consistent process behavior.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">In which industries are jet mills commonly applied?</h3>
            <p className="text-slate-600 leading-relaxed">Jet mills are used extensively in the pharmaceutical industry for API micronization and dry powder inhaler formulation development. In the cosmetics sector, they are applied to the processing of pigments and mineral powders such as titanium dioxide. Food manufacturers use jet mills for spice grinding and nutraceutical powder processing. Specialty chemical producers rely on them for fine-grinding of polymers, pigments, and flame retardant materials. Mineral processors apply jet milling to talc, precipitated silica, kaolin, and related industrial minerals.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How are APIs processed using a jet mill?</h3>
            <p className="text-slate-600 leading-relaxed">API milling with a jet mill involves several controlled process steps. The feed material is first conditioned to the appropriate moisture level and particle size range to ensure stable feeding. It is then metered into the grinding chamber at a controlled rate via an injection nozzle system. Within the chamber, high-pressure gas streams drive inter-particle collisions that progressively reduce the API to the target particle size. A classifier wheel or fixed-vane classifier retains oversized material for further grinding and discharges on-specification product to a downstream collection system. Process parameters are established during development and formally validated prior to GMP production.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is the operating mechanism of a jet mill?</h3>
            <p className="text-slate-600 leading-relaxed">The grinding mechanism in a jet mill is based entirely on pneumatic energy transfer. High-pressure gas is supplied to an array of nozzles arranged around the grinding chamber perimeter. As gas expands through the nozzles, it accelerates particles to high velocities. The resulting inter-particle and particle-to-wall collisions generate fracture forces sufficient to break down feed material to micron or sub-micron sizes. A built-in classification stage controls the maximum particle size leaving the mill, returning larger particles to the active grinding zone until they meet the specified size criterion.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What sectors most commonly utilize jet mill technology?</h3>
            <p className="text-slate-600 leading-relaxed">The primary sectors utilizing jet mill technology include pharmaceutical manufacturing (API and excipient micronization), cosmetic ingredient processing (pigments, minerals), food and nutraceutical production (flavor and supplement powders), specialty chemical manufacturing (polymers, pigments, flame retardants), and industrial mineral processing (talc, silica, kaolin). In each case, the requirement for controlled fine particle size, product purity, and absence of thermal degradation drives the selection of jet milling over conventional mechanical size-reduction equipment.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What are the key technical benefits of jet milling for API production?</h3>
            <p className="text-slate-600 leading-relaxed">For API production, jet milling provides contamination-free size reduction through an all-gas grinding mechanism with no metal wear surfaces. The process generates negligible heat, which preserves the chemical and polymorphic stability of sensitive pharmaceutical compounds. Particle size distribution is precisely controlled via classifier adjustment, enabling the manufacturer to meet tight specifications for bioavailability-critical formulations. Systems are available with full containment provisions for potent compounds, and all product-contact surfaces can be supplied in pharmaceutical-grade stainless steel with electropolished finishes to support cGMP compliance and cleaning validation.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Can jet mills be used for processing potent or hazardous compounds?</h3>
            <p className="text-slate-600 leading-relaxed">Yes. Jet mills can be integrated into contained processing systems designed for handling highly potent, cytotoxic, or otherwise hazardous powders. Containment solutions including glove box integration, split butterfly valve connections, and local exhaust ventilation are available depending on the occupational exposure band (OEB) classification of the material. The enclosed, pressure-balanced grinding chamber design minimizes dust generation and product exposure risk during normal operation and during product changeover or cleaning procedures.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the classification system within a jet mill control particle size output?</h3>
            <p className="text-slate-600 leading-relaxed">The classifier integrated into a jet mill operates on the principle of centrifugal force versus drag force balance. In a dynamic classifier, a rotating wheel generates a centrifugal field within the classification zone. Particles above the target cut size experience sufficient centrifugal force to be rejected back into the grinding zone, while particles below the cut size are carried through the classifier by the gas stream to the product collector. The cut point is adjusted by modifying classifier wheel speed and gas flow rate, allowing the operator to tune the product particle size distribution to the required specification without mechanical intervention or hardware changes.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our process engineering team to discuss jet mill configuration, classifier selection, and containment options for your specific material and particle size requirements.</p>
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
