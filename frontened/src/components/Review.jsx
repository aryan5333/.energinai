import { useEffect, useRef } from "react";

// ── Scroll Reveal Hook ────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("scroll-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const animStyles = `
  .review-row {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .review-row.scroll-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;

// ── Testimonial Data ──────────────────────────────────────────────
const testimonials = [
  {
    name: "Mr. Sanjeev Swarnkar",
    location: "Bhopal, Madhya Pradesh",
    pullQuote: '"Sometimes the best decisions begin with a recommendation you trust."',
    bottomQuote: '"When you see a solution working so well in your own family, the decision becomes easy."',
    paragraphs: [
      "When my sister-in-law, Mrs. Girija Swarnkar, installed solar with EnerginAI, we saw the results up close. During family visits she often showed us the EnerginAI app and how easily she could track generation and electricity usage. Seeing how clearly she understood her energy consumption convinced me that this was more than just solar panels — it was a smart energy system.",
      "Her positive experience with the EnerginAI team made our decision simple. From consultation to installation, their service was professional and well organized. The system they designed fits our home perfectly and the entire process was smooth.",
      "What I appreciate most is the EnerginAI Smart Monitor and App. It gives us a real-time view of our solar generation, household consumption, and savings all in one place. Instead of guessing, we can clearly see how our electricity is being produced and used every day. That visibility makes our solar system feel truly intelligent, not just installed.",
    ],
    image: "https://res.cloudinary.com/dalrx2wig/image/upload/v1774201909/rev_img_4_vfpbwv.png",
  },
  {
    name: "Mrs. Girija Swarnkar",
    location: "Bhopal, Madhya Pradesh",
    pullQuote: '"I don\'t believe in waiting for problems to grow — I believe in solving them early."',
    bottomQuote: '"Making the switch wasn\'t just about reducing bills. It was about taking control."',
    paragraphs: [
      "When my electricity bills began rising consistently, I didn't dismiss it as a seasonal spike. I reviewed my past bills, compared usage patterns, and realized this wasn't temporary — it was a trend. Instead of continuing to pay more each month without clarity, I decided to invest in a long-term solution.",
      "After careful research, I chose to install solar with EnerginAI. What impressed me most was not just the installation quality, but the intelligence of their system. The team provided a clear breakdown of my energy needs and designed a solution tailored precisely for my home.",
      "The Smart Monitor and App completely changed how I manage my electricity. I can now track real-time generation, monitor consumption, and understand exactly where my energy is going. It gives me practical insights and the confidence to make informed decisions.",
      "Today, I don't just generate my own electricity — I understand and manage it with complete visibility.",
    ],
    image: "https://res.cloudinary.com/dalrx2wig/image/upload/v1774325027/rev_img_3_ot38t5.jpg",
  },
  {
    name: "Mr. Santram Ahirwar",
    location: "Bhopal, Madhya Pradesh",
    pullQuote: '"A new home comes with big dreams — but rising bills and sustainability concerns were worrying me. EnerginAI brought clarity and control."',
    bottomQuote: '"If you\'re serious about saving money and building a truly sustainable solar home, EnerginAI is the one solution I trust and recommend — without hesitation."',
    paragraphs: [
      "As a new homeowner, I wanted my house to be efficient and future-ready from day one. But as electricity usage started increasing, I became concerned about rising bills and whether my home was truly sustainable in the long run.",
      "I run a shop related to electronic products, so I understand technology and energy systems fairly well. That's when I realized that monitoring and real-time insights were the missing piece. Solar alone wasn't enough — I needed visibility into how energy was being used and exported.",
      "After installing EnerginAI's system, everything started to make sense. The smart monitor and app showed me exactly how much power my home was consuming, how much solar I was generating, and how much energy I was exporting back to the grid — clearly and in real time.",
      "Very soon after installation, I could see my solar surplus being exported, track it daily through the app, and make informed decisions about my energy usage.",
    ],
    image: "https://res.cloudinary.com/dalrx2wig/image/upload/v1774325033/rev_img_2_xpzgfh.jpg",
  },
  {
    name: "Mrs. Jyoti Rajesh Singh",
    location: "Bhopal, Madhya Pradesh",
    pullQuote: '"High bills, no control, constant stress — until I found EnerginAI. Now my bills are ₹0 and I feel genuinely energy-independent."',
    bottomQuote: '"I didn\'t just find a service — I found a solution that changed how I manage my home, my savings, and my peace of mind."',
    paragraphs: [
      "For months, my electricity bills kept rising and I had no idea why. I'd try cutting down usage, but nothing seemed to change. It was frustrating and honestly defeating — paying more every month without really understanding what was going on.",
      "That's when I came across EnerginAI and looked into their home assessment. The whole experience felt smooth and reassuring. They walked me through everything, helped me understand my actual usage, and designed a solution that fit my home's specific needs.",
      "Once the EnerginAI Smart Monitor and App was installed, things finally became clear. I could see in real-time how much my home was using, how much solar was being generated, and even how much I was exporting back to the grid.",
      "Within the first week, my solar was producing most of my home's demand, and my bill dropped to ₹0. I finally understood my energy system and felt fully in control.",
    ],
    image: "https://res.cloudinary.com/dalrx2wig/image/upload/v1774325044/rev_img_1_mxkhru.jpg",
  },
];

// ── Single Testimonial ────────────────────────────────────────────
function TestimonialCard({ t }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="review-row max-w-5xl mx-auto px-6 lg:px-10 py-16 flex flex-col md:flex-row gap-12 border-b border-gray-100">

      {/* Single Image — left */}
      <div className="flex-shrink-0 w-full md:w-[320px]">
        <img
          src={t.image}
          alt={t.name}
          className="rounded-2xl w-full object-cover h-[470px] mt-8"
        />
      </div>

      {/* Content — right */}
      <div className="flex-1 min-w-0">
        <h2 className="text-[28px] font-semibold text-[#0d1f4c] mb-1">{t.name}</h2>
        <p className="text-[15px] font-semibold text-orange-500 mb-5">{t.location}</p>

        {/* Pull quote */}
        <blockquote className="border-l-4 border-orange-400 bg-orange-50 px-4 py-3 rounded-r-lg text-[17px] italic text-gray-700 font-medium leading-relaxed mb-5">
          {t.pullQuote}
        </blockquote>

        {/* Paragraphs */}
        {t.paragraphs.map((p, i) => (
          <p key={i} className="text-[16px] text-gray-600 leading-relaxed mb-4">{p}</p>
        ))}

        {/* Bottom quote */}
        <blockquote className="border-l-4 border-blue-700 bg-blue-50 px-4 py-3 rounded-r-lg text-[17px] italic text-gray-600 leading-relaxed mt-4">
          {t.bottomQuote}
        </blockquote>
      </div>
    </div>
  );
}

// ── Main Reviews Page ─────────────────────────────────────────────
export default function Reviews() {
  return (
    <>
      <style>{animStyles}</style>

      <div className="font-sans bg-white text-gray-800">

        {/* Hero */}
        <section className="bg-[#0d1f4c] py-12 md:py-20 px-6 text-center">
          <h1 className="text-[34px] md:text-[48px] font-extrabold text-white tracking-tight">
            Meet Our Customers
          </h1>
        </section>

        {/* Testimonials */}
        <div>
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>

        {/* CTA Bottom */}
        <section className="text-center py-20 px-6 bg-white">
          <h2 className="text-[24px] md:text-[32px] font-bold text-[#0d1f4c] mb-3">
            People are changing the way they live — you can too.
          </h2>
          <p className="text-[15px] text-gray-500 max-w-md mx-auto mb-8 leading-relaxed">
            Take control of your home's energy, reduce your bills, and experience independence with EnerginAI.
          </p>
          <a
            href="/get-started"
            className="inline-block bg-[#0d1f4c] hover:bg-orange-500 text-white font-semibold text-[15px] px-10 py-4 rounded-xl transition-colors duration-200"
          >
            Start Your Journey
          </a>
        </section>

      </div>
    </>
  );
}