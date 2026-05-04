import React from "react";

export default function DoubleConeMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">Double Cone Mixer</h1>
          <p className="text-slate-300 text-lg">Symmetrical tumble-blending equipment engineered for low-shear, uniform dry powder mixing in regulated process environments.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The double cone mixer is a batch-type tumble blender designed to achieve thorough homogeneity of free-flowing dry powders and granules with minimal mechanical shear. Rotation of the symmetrical double-cone vessel around a horizontal axis produces a continuous, gravity-driven cascading action that redistributes particles uniformly without internal agitation. This configuration is widely specified in pharmaceutical, nutraceutical, food processing, and specialty chemical manufacturing where blend uniformity, particle integrity, and cleanability are primary process requirements.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Double Cone Mixers — Precise, Uniform Powder Blending</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Advanced Engineering • Consistent Performance • Robust Construction • Competitive Pricing • Comprehensive Warranty</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a double cone mixer and how does it function?</h3>
            <p className="text-slate-600 leading-relaxed">A double cone mixer is a tumble-style batch blending machine engineered for gentle, highly homogeneous dry blending of free-flowing powders and granular materials. Similar in principle to a V-blender, it operates through gravity and vessel geometry without relying on internal agitation elements, but employs a single symmetrical double-cone vessel rather than a bifurcated V-shaped configuration. The primary advantage of this design is its capacity to achieve excellent blend uniformity under extremely low-shear conditions, while maintaining straightforward vessel geometry, efficient material discharge, and ease of cleaning. Double cone mixers are extensively utilized in pharmaceutical, nutraceutical, food processing, and specialty chemical industries where preserving particle integrity and maintaining blend purity are critical process objectives.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the mixing action inside a double cone mixer work?</h3>
            <p className="text-slate-600 leading-relaxed">During blending operations, the double-cone vessel rotates continuously about a horizontal axis. As the vessel turns, powder cascades gravitationally from one cone section into the other, causing particles to repeatedly separate, flow across the vessel geometry, and recombine. With each successive rotation, random particle redistribution increases progressively until uniform homogeneity is achieved. This uninterrupted tumbling motion accomplishes thorough blending without generating compression forces, impact stresses, or frictional heat, making it particularly suitable for delicate or thermally sensitive materials.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What distinguishes a double cone mixer from other tumble blender designs?</h3>
            <p className="text-slate-600 leading-relaxed">While double cone mixers share the low-shear blending philosophy of V-blenders, they differ in vessel geometry and internal flow characteristics. The double cone design delivers symmetrical tumble mixing, eliminates internal agitators and shear-inducing components, minimizes powder retention zones within the vessel, facilitates complete and clean material discharge, and simplifies cleaning, inspection, and validation procedures. The uncomplicated single-vessel geometry is particularly well-suited to regulated industries where process cleanliness, documentation, and equipment qualification are mandatory requirements.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What materials are typically processed in a double cone mixer?</h3>
            <p className="text-slate-600 leading-relaxed">Double cone mixers are routinely employed for processing free-flowing pharmaceutical powders, fragile granules and crystalline materials, nutraceutical powder blends, specialty food ingredients, and fine chemical powders. Optimal performance is achieved when the constituent materials exhibit comparable particle size distributions and bulk densities, and when the application does not demand aggressive dispersion or deagglomeration of cohesive powders.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does a double cone mixer compare to other mixer types?</h3>
            <p className="text-slate-600 leading-relaxed">At a functional level, each mixer type addresses different blending requirements: ribbon mixers are optimized for high-throughput applications involving moderate shear; paddle mixers deliver gentle horizontal blending with low energy input; conical screw mixers provide gentle vertical circulation suited to cohesive materials; V-blenders use a split-vessel geometry to achieve divide-and-recombine tumble mixing; and double cone mixers deliver symmetrical, low-shear tumble blending within a single continuous vessel. Double cone mixers are typically selected when a simpler internal geometry, easier cleanability, or more complete discharge is preferred over a V-shell configuration.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">Why is understanding the double cone mixing principle important for process selection?</h3>
            <p className="text-slate-600 leading-relaxed">A clear understanding of the double cone blending mechanism directly informs equipment selection decisions. Because the process relies entirely on gravity-driven tumbling without mechanical agitation, double cone mixers preserve particle morphology, generate negligible fines during operation, produce consistent and repeatable blend results, and scale predictably provided that material flow characteristics are well defined. These mixers are specified primarily for applications that demand blend integrity and process cleanliness rather than rapid cycle times or high-intensity mixing.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our process engineers to evaluate double cone mixer configurations, vessel capacities, and optional features including jacketing, vacuum rating, and sanitary finishes for your specific application.</p>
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
