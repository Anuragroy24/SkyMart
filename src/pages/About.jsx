import { useNavigate } from 'react-router-dom'

const STATS = [
  ['20K+', 'Products'],
  ['50K+', 'Happy Customers'],
  ['4.9', 'Avg. Rating'],
  ['99%', 'On-time Delivery'],
]

const VALUES = [
  ['🛡️', 'Trust', 'Every product is verified for quality and authenticity before listing.'],
  ['🚚', 'Speed', 'We obsess over delivery times so your orders arrive when promised.'],
  ['💚', 'Community', 'Built around real customer feedback, not just business metrics.'],
  ['⭐', 'Quality', 'We curate the best — no filler, no junk, just great products.'],
]

const TEAM = [
  ['A', 'Aryan Shah', 'Founder & CEO', 'bg-accent text-black'],
  ['P', 'Priya Mehta', 'Head of Product', 'bg-blue-500'],
  ['R', 'Rohan Verma', 'Lead Engineer', 'bg-purple-500'],
  ['S', 'Sneha Kapoor', 'Design Director', 'bg-pink-500'],
]

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-3">
          About Sky<span className="text-accent">Mart</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          SkyMart is a next-generation e-commerce platform built to make online shopping fast, fair, and enjoyable — for everyone.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {STATS.map(([value, label]) => (
          <div key={label} className="border border-base-border rounded-xl p-5 text-center">
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="border border-base-border rounded-2xl p-8 mb-10">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <div className="text-gray-400 leading-relaxed space-y-4">
          <p>
            SkyMart started in 2022 as a small side project — two engineers tired of bloated, slow
            e-commerce experiences. We asked ourselves: what if shopping online was actually{' '}
            <em>enjoyable</em>?
          </p>
          <p>
            Three years later, SkyMart serves over 50,000 customers across the country. We stock
            electronics, fashion, jewelry, and everyday essentials — all at prices that don't
            require a second mortgage.
          </p>
          <p>
            We're still the same team at heart: obsessed with speed, transparency, and making you
            feel good about every purchase you make here.
          </p>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center mb-6">What We Stand For</h2>
      <div className="grid md:grid-cols-2 gap-4 mb-12">
        {VALUES.map(([icon, title, desc]) => (
          <div key={title} className="border border-base-border rounded-2xl p-5 flex gap-4">
            <span className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
              {icon}
            </span>
            <div>
              <p className="font-semibold mb-1">{title}</p>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-center mb-6">Meet the Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {TEAM.map(([initial, name, role, color]) => (
          <div key={name} className="border border-base-border rounded-2xl p-6 text-center">
            <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center font-bold ${color}`}>
              {initial}
            </div>
            <p className="font-semibold">{name}</p>
            <p className="text-xs text-gray-500">{role}</p>
          </div>
        ))}
      </div>

      <div className="border border-accent/40 rounded-2xl p-10 text-center">
        <h3 className="text-2xl font-bold mb-2">Ready to shop?</h3>
        <p className="text-gray-500 mb-6">Explore thousands of products at unbeatable prices.</p>
        <button
          onClick={() => navigate('/shop')}
          className="bg-accent text-black font-semibold px-8 py-3 rounded-full hover:bg-accent-dark transition-colors"
        >
          Browse Products →
        </button>
      </div>
    </div>
  )
}
