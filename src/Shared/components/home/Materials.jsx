import React from "react";

export default function Materials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <p className="uppercase tracking-[4px] text-orange-500 font-medium mb-4">
            Materials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Very Serious <br />
            Materials For Making <br />
            Furniture
          </h2>

          <p className="text-gray-500 leading-8 max-w-md">
            Because panto was very serious about designing furniture
            for our environment, using a very expensive and famous
            capital but at a relatively low price.
          </p>

          <button className="mt-8 text-orange-500 flex items-center gap-2 hover:gap-4 transition-all">
            More Info →
          </button>
        </div>

        {/* Right Images */}
        <div className="grid grid-cols-2 gap-6 items-center">

          {/* Left Column */}
          <div className="flex flex-col gap-6">
            <img
              src="/images/id1.png"
              alt=""
              className="w-full h-48 object-cover rounded-3xl shadow-xl"
            />

            <img
              src="/images/id2.png"
              alt=""
              className="w-full h-72 object-cover rounded-3xl shadow-xl"
            />
          </div>

          {/* Right Column */}
          <div>
            <img
              src="/images/id3.png"
              alt=""
              className="w-full h-full object-cover rounded-3xl shadow-xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}