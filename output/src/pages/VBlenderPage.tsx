import React from "react";

export default function VBlenderPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">PerMix V-Blender — Precision Dry Powder Blending Systems</h1>
          <p className="text-slate-300 text-lg">Tumble-style V-type blenders engineered for low-shear, homogeneous dry blending across capacities from 1 to 30,000 liters.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The PerMix V-Blender is a gravity-driven tumble mixer built for applications requiring uniform powder blending without mechanical agitation, frictional heat, or particle attrition. Its twin-shell V-shaped vessel rotates about a horizontal axis, continuously dividing and recombining the powder charge to achieve consistent blend homogeneity. Available across a broad capacity range and configurable with vacuum, drying, and intensifier bar options, PerMix V-Blenders are deployed in pharmaceutical, nutraceutical, food, and specialty chemical processing environments.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">PerMix V-Blender: Engineered for Gentle, Uniform Dry Blending</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Industry-leading innovation — Superior process performance — Consistent build quality — Competitive pricing — Comprehensive warranty coverage</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a V-Blender and how does it function as a powder mixer?</h3>
            <p className="text-slate-600 leading-relaxed">A V-blender, also referred to as a V-type mixer, is a tumble-style dry powder blending unit designed to achieve high blend uniformity under minimal shear conditions. The mixer operates without internal agitators; instead, two cylindrical shells joined at an angle to form a V-shaped vessel rotate slowly about a horizontal axis. As the vessel turns, the powder charge is repeatedly divided between the two legs of the V and recombined at the junction, producing progressive randomization of particle positions with each rotation. This divide-and-recombine mechanism generates thorough homogeneity without applying mechanical force, compressive loading, or frictional heat to the material. Because mixing energy is supplied entirely by gravity and vessel geometry, V-blenders are well suited for processing fragile crystals, compressible powders, and ingredients where preserving particle morphology is a process requirement. The absence of internal moving parts also simplifies cleaning and reduces contamination risk, which is particularly relevant in regulated pharmaceutical and food processing environments.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the V-blending process work during operation?</h3>
            <p className="text-slate-600 leading-relaxed">During a blending cycle, the V-shaped vessel rotates continuously about its horizontal drive axis. As rotation progresses, the powder bed alternately flows into each of the two cylindrical legs under the influence of gravity. At the convergence point, the two sub-streams recombine and are subsequently redistributed as the vessel continues to rotate. Each complete revolution incrementally repositions particles throughout the batch, and the cumulative effect of many rotations produces a statistically uniform blend. Because the mixing mechanism is purely gravitational with no internal impellers, paddles, or ribbons, shear forces on the material remain negligible throughout the cycle. Blend time and rotational speed are selected based on material bulk density, particle size distribution, and the required relative standard deviation of the final blend.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What distinguishes V-Blenders from other powder mixer configurations?</h3>
            <p className="text-slate-600 leading-relaxed">V-blenders operate on a fundamentally different principle from agitator-driven mixers such as ribbon, paddle, plow, fluidized zone, or conical screw units. The key distinctions are the absence of internal mixing elements, the elimination of frictional and impact-induced heat generation, and the inability of the vessel geometry to compress or compact the powder bed. Ribbon mixers are optimized for high throughput with moderate shear. Paddle mixers deliver gentle horizontal blending using low-profile impellers. Plow mixers apply high specific energy to disperse agglomerates and wet materials. Conical screw mixers provide gentle vertical circulation suited for cohesive powders. V-blenders, by contrast, rely entirely on gravitational flow to achieve redistribution, making them the lowest-shear tumble blending option available. This characteristic makes them the preferred configuration when particle shape, size, and surface integrity must be preserved throughout the blending operation.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What types of materials are typically processed in a V-Blender?</h3>
            <p className="text-slate-600 leading-relaxed">V-blenders are most effective with free-flowing dry powders and granules that do not require aggressive dispersion or the breakdown of agglomerates. Commonly processed materials include pharmaceutical excipients and active blends, nutraceutical powder formulations, specialty food ingredients, fine chemical powders, and fragile crystalline solids. Optimal blending performance is achieved when the components to be mixed have comparable particle size distributions and bulk densities, as significant disparities in these properties can lead to segregation during rotation. V-blenders are generally not recommended for cohesive, hygroscopic, or highly segregating powders without the addition of an intensifier bar to provide supplemental dispersion.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the V-Blender compare to other mixer types at a process level?</h3>
            <p className="text-slate-600 leading-relaxed">At the process level, each mixer type is optimized for a distinct set of material and application requirements. Ribbon mixers prioritize batch throughput and handle a wide range of powder and paste consistencies. Paddle mixers offer gentle horizontal blending with low impeller clearances suitable for fragile granules. Plow mixers deliver high specific energy input, enabling dispersion of wet masses and agglomerates. Conical screw mixers provide gentle, low-shear vertical circulation appropriate for cohesive or heat-sensitive materials. V-blenders occupy the low-shear end of the spectrum, making them the preferred selection when blend uniformity must be achieved without any mechanical force on the particles. When the primary process objective is compositional homogeneity with full preservation of particle integrity, the V-blender is typically the most technically appropriate choice.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Why is understanding the V-blending principle important for equipment selection?</h3>
            <p className="text-slate-600 leading-relaxed">A clear understanding of the V-blending mechanism is essential for making an informed mixer selection. Because the blending action is gravity-driven and shear-free, V-blenders consistently produce blends with low fines generation and minimal degradation of particle morphology. The process scales predictably when material flow properties are well characterized, and the simple vessel geometry facilitates validation in regulated manufacturing environments. V-blenders are not selected for their cycle speed but for their ability to deliver compositionally pure, particle-intact blends that meet tight uniformity specifications. In industries where blend homogeneity directly affects product efficacy or regulatory compliance, this capability represents a critical process requirement.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Under what conditions is a V-Blender the appropriate mixer selection?</h3>
            <p className="text-slate-600 leading-relaxed">A V-blender is the appropriate selection when the process requires dry blending of free-flowing powders with minimal shear, no heat generation, and full preservation of particle morphology. Specific indicators that favor a V-blender include materials that are mechanically fragile or abrasion-sensitive, formulations where particle size distribution must be maintained post-blending, applications in regulated industries requiring straightforward vessel cleaning and validation, and processes where segregation potential is low due to similar component densities and particle sizes. V-blenders are also well suited for intermediate or final blending steps in pharmaceutical solid dosage manufacturing, where blend uniformity requirements are defined by pharmacopeial or regulatory standards.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">In what scenarios is a V-Blender the preferred blending solution?</h3>
            <p className="text-slate-600 leading-relaxed">V-blenders are the preferred solution in scenarios where compositional uniformity is the primary performance criterion and shear or mechanical impact would compromise the integrity of the blend components. Typical scenarios include final blending of pharmaceutical powder formulations prior to tableting or encapsulation, blending of fragile nutraceutical granules, preparation of specialty chemical blends with defined particle specifications, and food ingredient blending where particle structure must be retained. The geometry and operating principle also make V-blenders straightforward to clean between batches, which supports multi-product manufacturing in regulated facilities.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">When is a V-Blender not the recommended equipment choice?</h3>
            <p className="text-slate-600 leading-relaxed">A V-blender is not recommended when the materials to be processed are cohesive, sticky, or significantly hygroscopic, as these properties inhibit the gravity-driven flow on which the blending mechanism depends. It is also unsuitable for applications requiring the dispersion of agglomerates or the incorporation of liquid additions without supplemental equipment such as an intensifier bar. When components differ substantially in particle size or bulk density, segregation during rotation may counteract blending progress, making an agitator-driven mixer a more appropriate selection. Additionally, V-blenders are not suited for wet granulation, paste blending, or applications requiring heat transfer through the vessel wall without the integration of a jacketed shell or vacuum drying option.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact PerMix engineering to specify the appropriate V-Blender capacity, material configuration, and optional features for your process requirements.</p>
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
