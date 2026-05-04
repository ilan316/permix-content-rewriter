import React from "react";

export default function 3dMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">3D Tumble Mixer</h1>
          <p className="text-slate-300 text-lg">Multi-axis tumble mixing for precise homogenization of powders with varying particle sizes and bulk densities.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The PerMix 3D Mixer is a tumble-style blending unit engineered to achieve uniform powder homogenization through simultaneous multi-axis vessel movement. By continuously reorienting the mixing container in three dimensions, the system eliminates segregation tendencies common in single-axis tumble designs. This approach delivers consistent blend uniformity without the use of internal agitators, making it particularly suited to fragile, high-value, or density-mismatched powder formulations.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">PerMix 3D Mixer</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Engineered for Superior Innovation — Consistent Performance — Rigorous Quality Standards — Competitive Pricing — Comprehensive Warranty Coverage</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Is a 3D Mixer?</h3>
            <p className="text-slate-600 leading-relaxed">A 3D mixer, also referred to as a three-dimensional motion mixer, is a tumble-type powder blending machine that produces uniform mixing by simultaneously rotating the mixing vessel across multiple axes. Unlike conventional tumble mixers that rely on a single rotational plane or internal agitator elements, a 3D mixer continuously repositions the entire powder batch in space throughout the blending cycle. This multi-axis movement produces thorough, gentle blending even for materials that exhibit strong segregation tendencies when processed in standard tumble or agitator-based equipment. 3D mixers are broadly applied in pharmaceutical manufacturing, nutraceutical production, specialty food processing, and advanced materials handling where blend uniformity, particle integrity, and batch-to-batch reproducibility are essential requirements.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How Does 3D Mixing Work?</h3>
            <p className="text-slate-600 leading-relaxed">During a 3D mixing cycle, the vessel rotates about its own central axis while simultaneously oscillating and tumbling across additional perpendicular planes. This compound motion continuously lifts, redistributes, and reorients the powder bed throughout operation. Each particle undergoes constant positional displacement without exposure to shear forces. The true three-dimensional trajectory of the vessel prevents powder from settling into repetitive flow channels — a known limitation of single-axis tumble blenders such as V-blenders and double cone mixers. The absence of fixed tumble patterns means that even low-density or fine-particle components are effectively integrated into the bulk blend.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Distinguishes 3D Mixers from Conventional Tumble Blenders?</h3>
            <p className="text-slate-600 leading-relaxed">3D mixers differ in fundamental design principle from V-blenders and double cone mixers. Key distinctions include the elimination of fixed, repetitive tumble patterns that can reinforce stratification, the ability to achieve blend homogeneity at reduced fill levels, the absence of internal agitators or mechanical shear elements, and minimal heat generation during operation. Rather than depending solely on gravitational forces, 3D mixers apply controlled spatial displacement to continuously disrupt particle layering. This makes them suitable for density-mismatched or particle-size-variable formulations that do not achieve adequate uniformity in conventional tumble equipment.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What Materials Are Typically Processed in 3D Mixers?</h3>
            <p className="text-slate-600 leading-relaxed">3D mixers are well suited to a range of powder materials, including pharmaceutical active ingredients and excipients, nutraceutical powder blends, fine specialty chemicals, food ingredient powders, and high-value or advanced material formulations. They are particularly effective for formulations that present blending challenges in standard tumble mixers due to density differences, particle size variation, or sensitivity to mechanical shear. The gentle, shear-free motion preserves particle morphology while still achieving the blend uniformity required for regulated manufacturing environments.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How Do 3D Mixers Compare to Other Mixer Types?</h3>
            <p className="text-slate-600 leading-relaxed">At a comparative level: V-blenders operate on a split-and-recombine tumble principle within a single plane; double cone mixers use symmetrical end-over-end tumbling; conical mixers employ slow vertical circulation driven by a rotating screw or orbit arm; and 3D mixers apply continuous multi-axis spatial movement to the entire vessel. 3D mixers are typically selected when standard tumble blenders cannot achieve the required blend uniformity — particularly for segregation-prone materials — and when high-shear processing would damage or alter the physical properties of the powder.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Why Is Understanding the 3D Mixing Principle Important for Equipment Selection?</h3>
            <p className="text-slate-600 leading-relaxed">Understanding the operating principle of 3D mixing directly informs mixer selection decisions. The multi-axis motion mechanism explains why these units achieve high blend uniformity with minimal shear input, why they reduce segregation in formulations containing components of differing density or particle size, and why particle structure is preserved throughout the blending cycle. Scale-up behavior is predictable when material physical properties are well characterized. 3D mixers are not selected for high throughput or rapid cycle times, but rather for blend reliability and consistency in demanding, often regulated, powder processing applications.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our engineering team to discuss vessel sizing, material compatibility, and configuration options for your specific powder blending application.</p>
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
