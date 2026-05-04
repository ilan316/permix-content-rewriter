import React from "react";

export default function ConicalMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">PerMix Conical Screw Mixer</h1>
          <p className="text-slate-300 text-lg">Vertical low-shear batch mixing for fragile, heat-sensitive, and segregation-prone powder blends.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The PerMix Conical Mixer, also referenced in the industry as a Nauta-type mixer, is a vertical batch blending system engineered for applications requiring exceptional blend uniformity with minimal mechanical stress on the product. A centrally mounted rotating screw within a conical vessel generates a continuous three-dimensional circulation pattern, combining upward screw transport with gravity-driven wall descent. This configuration delivers thorough homogenization without imposing the shear forces, heat generation, or particle attrition associated with high-speed mixing technologies.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Conical Mixer — Precision Low-Shear Blending by PerMix</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Engineered for particle-sensitive applications demanding consistent batch homogeneity, the PerMix Conical Mixer series combines proven screw-in-cone geometry with robust construction and broad industry compliance.</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a conical mixer and how is it defined?</h3>
            <p className="text-slate-600 leading-relaxed">A conical mixer, frequently designated as a conical screw mixer, is a vertical batch processing unit operating on a low-shear principle. The machine is purpose-built to achieve high blend uniformity while maintaining particle integrity throughout the mixing cycle. It is the preferred technology for processing materials that are mechanically fragile, prone to density-driven segregation, or thermally sensitive. In contrast to horizontal mixer designs that depend on high-velocity impeller action, the conical mixer employs a slowly rotating helical screw positioned centrally within a tapered vessel. The screw continuously lifts material from the vessel base upward, while gravity simultaneously draws material back down along the cone wall, establishing a closed, three-dimensional circulation loop. This gentle mechanism produces thorough homogeneity with negligible product degradation across the entire batch volume.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the mixing process function inside a conical mixer?</h3>
            <p className="text-slate-600 leading-relaxed">The conical mixing process relies on two simultaneous and complementary flow vectors. First, the rotating screw engages material at the lowest point of the cone and conveys it vertically upward toward the surface. Second, as displaced material reaches the upper region of the vessel, gravity returns it along the sloped vessel wall back toward the screw intake at the cone apex. This cyclical upward-and-downward particle movement repeats continuously throughout the batch run, ensuring every portion of the charge undergoes repeated positional change. Because this circulation is driven by low-speed screw rotation and natural gravitational flow, the process imposes no significant impact loading, no compressive forces, and no elevated shear — all batch turnover is achieved through gentle, controlled motion.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What distinguishes conical mixers from other mixer configurations?</h3>
            <p className="text-slate-600 leading-relaxed">Conical mixers occupy a distinct functional position relative to ribbon, paddle, plow, and fluidized-zone mixer types. The defining characteristics of conical mixer design include operation at very low screw rotational speeds, inherent suppression of particle breakage and attrition, elimination of stagnant or dead-zone regions within the vessel, prevention of density-driven component separation during blending, and effectively zero frictional heat generation. The underlying principle is that the conical geometry and gravity handle the bulk of material movement — the screw functions as a gentle transport mechanism rather than an aggressive mixing element. This approach is fundamentally different from designs that apply mechanical force to achieve dispersion.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What types of materials are suited for processing in a conical mixer?</h3>
            <p className="text-slate-600 leading-relaxed">Conical mixers are selected for a broad range of bulk solid materials where preservation of physical structure is a processing requirement. Common material categories include mechanically fragile powders and granules that would sustain damage in high-shear equipment, blends containing components with significant bulk density differences that are susceptible to post-mix segregation, fine powders with a tendency toward de-mixing under dynamic conditions, thermally sensitive ingredients that cannot tolerate frictional heat, and regulated materials used in pharmaceutical, nutraceutical, food, and specialty chemical formulations. The conical mixer is particularly well-suited when product specifications require confirmed blend uniformity without any modification to particle size distribution or surface characteristics.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does a conical mixer compare to other mixer technologies at a functional level?</h3>
            <p className="text-slate-600 leading-relaxed">Each mixer type is optimized for a specific processing priority. Ribbon mixers are configured for high-throughput horizontal blending of free-flowing materials. Paddle mixers deliver controlled, gentle horizontal agitation with moderate shear. Plow mixers apply high-energy mechanical action suited for dispersion and agglomerate breakdown. Fluidized-zone mixers prioritize rapid mixing through high-velocity particle suspension. Conical mixers are optimized specifically for blend homogeneity at the lowest achievable shear input. When the critical quality attribute of a formulation is particle integrity — not mixing speed or throughput — conical mixer technology is typically the technically appropriate selection.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Why is understanding conical mixing principles important for equipment selection?</h3>
            <p className="text-slate-600 leading-relaxed">A clear understanding of how conical mixing operates directly informs whether the technology is appropriate for a given application. Conical mixers produce consistently uniform blends because the three-dimensional circulation ensures complete batch turnover without preferential mixing zones. They reduce fines generation because the low-speed screw imposes minimal mechanical stress on individual particles. They suppress segregation risk because continuous circulation prevents density stratification from establishing during the mix cycle. They scale predictably because the underlying gravitational and geometric principles remain constant from laboratory to full production scale. These characteristics collectively explain why conical mixers are specified when other mixer types are determined to be mechanically excessive for a particular formulation.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact PerMix engineering to discuss conical mixer sizing, material compatibility, and configuration options for your specific process requirements.</p>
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
