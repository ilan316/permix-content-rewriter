import React from "react";

export default function VerticalPaddleMixerPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 text-sm font-medium uppercase tracking-widest mb-3">Powder Mixers</p>
          <h1 className="text-4xl font-bold mb-4">Vertical Paddle Mixer</h1>
          <p className="text-slate-300 text-lg">Low-shear batch powder blending with controlled vertical circulation for fragile and sensitive materials.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        {/* Intro */}
        <p className="text-lg text-slate-700 leading-relaxed mb-10 border-l-4 border-blue-500 pl-5">The PerMix Vertical Paddle Mixer is a batch-type powder mixing system engineered for gentle, uniform blending of free-flowing to moderately cohesive materials. Utilizing a centrally mounted paddle agitator within a vertical vessel, the unit achieves thorough homogeneity through controlled low-speed mechanical circulation rather than high-energy convective or gravitational movement. This design makes it well-suited for food, nutraceutical, chemical, and agricultural applications where particle integrity and blend consistency are primary requirements.</p>

        {/* Sections */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">Vertical Paddle Mixer Overview</h2>
          <p className="text-slate-600 leading-relaxed mb-4">Engineered for Performance · Built for Reliability · Designed for Scalability · Optimized for Value · Backed by Warranty</p>

      </section>

        {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What is a vertical paddle mixer and how does it function?</h3>
            <p className="text-slate-600 leading-relaxed">A vertical paddle mixer is a batch powder processing unit that achieves thorough, uniform blending through the action of a centrally mounted paddle agitator operating inside a vertical cylindrical vessel. In contrast to ribbon mixers, which rely on horizontal convective flow, or tumble-type mixers, which depend entirely on gravitational forces, the vertical paddle mixer drives material movement through low-speed mechanical rotation combined with structured vertical circulation. This approach delivers high blend uniformity with minimal shear input, making the equipment particularly appropriate for fragile granules, heat-sensitive compounds, and powders prone to segregation. Applications span food manufacturing, nutraceutical production, specialty chemical processing, and agricultural feed blending — anywhere that blend quality and gentle handling take priority over processing speed.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does the mixing action in a vertical paddle mixer work?</h3>
            <p className="text-slate-600 leading-relaxed">During a mixing cycle, a central vertical shaft rotates at a controlled low speed, driving specially configured paddles that progressively lift bulk material upward from the vessel base. As product reaches the upper portion of the mixing zone, it cascades back downward along the vessel walls under gravity. This continuous upward mechanical conveyance and downward gravitational return creates a repeating vertical circulation pattern. All particles pass through the active mixing zone multiple times per cycle, ensuring complete redistribution without the generation of localized high-shear zones or stagnant dead zones within the batch.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What distinguishes vertical paddle mixers from other mixer types?</h3>
            <p className="text-slate-600 leading-relaxed">Vertical paddle mixers occupy a distinct operational position between passive tumble-type mixers and high-energy horizontal agitator mixers. The vertical paddle design is specifically configured to deliver controlled mechanical movement at low agitator tip speeds, protecting particle morphology while achieving homogeneity that gravity-only systems cannot reliably produce. Compared to tumble mixers, vertical paddle units provide active mechanical drive for more consistent blending across variable material properties. Compared to ribbon or plow mixers, they impose significantly lower shear forces, making them appropriate when product fragility or heat sensitivity would be compromised by more aggressive mixing geometries. They are selected when the process demands predictable, repeatable blending without mechanical impact or excessive energy input.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">What types of materials are processed in vertical paddle mixers?</h3>
            <p className="text-slate-600 leading-relaxed">Vertical paddle mixers are designed to handle a broad range of powder and granular materials including: dry food powder blends and seasoning mixes; nutraceutical and dietary supplement formulations; agricultural premixes and animal feed ingredients; specialty industrial and fine chemicals; and fragile granules or crystalline solids requiring particle preservation. The equipment performs reliably across materials ranging from free-flowing powders to moderately cohesive bulk solids. It is particularly valued in applications where maintaining particle size distribution and preventing fines generation are critical to finished product quality.</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-5">
            <h3 className="font-semibold text-slate-800 mb-2">How does a vertical paddle mixer compare to other common mixer configurations?</h3>
            <p className="text-slate-600 leading-relaxed">At a functional level, each mixer type addresses a different mixing mechanism. Ribbon mixers operate through horizontal convective flow and are optimized for throughput speed. Plow mixers apply high-energy dispersion forces suited to cohesive or agglomerated materials. Tumble mixers rely solely on gravitational reorientation of the batch and offer no active mechanical drive. Vertical paddle mixers, by contrast, generate controlled low-shear vertical circulation using mechanical paddle action. This configuration is selected when an application requires more active mixing than a tumble system can provide, but cannot tolerate the shear intensity associated with ribbon, plow, or high-speed agitator designs. The vertical paddle mixer is the appropriate selection when consistency, particle protection, and process repeatability are the governing criteria.</p>
          </div>
        </div>
      </section>

        {/* CTA */}
        <div className="bg-slate-900 text-white rounded-xl p-8 mt-12 text-center">
          <p className="text-slate-300 mb-4">Contact our applications engineering team to evaluate material compatibility, specify batch capacity, and configure the appropriate vertical paddle mixer for your process requirements.</p>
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
