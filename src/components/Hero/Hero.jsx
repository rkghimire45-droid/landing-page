// import React from 'react';
// import { ArrowRight, Globe, Laptop, Megaphone, Settings } from 'lucide-react';

// export default function LandingPage() {
//   return (
//     <div className="bg-black text-white font-sans selection:bg-purple-500/30">
      
//       {/* --- HERO SECTION --- */}
//       <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
//         {/* Large Background Text Effect */}
//         <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
//           <h1 className="text-[20vw] font-bold text-white/[0.02] leading-none tracking-tighter">
//             EMPERIC
//           </h1>
//         </div>
        
//         {/* Radial Gradient Glow */}
//         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full" />

//         <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
//           <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
//             Innovate. <span className="text-purple-500">Integrate.</span> Accelerate.
//           </h1>
//           <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
//             Enhance your business efficiency, optimize operations, and drive growth with our 
//             cutting-edge IT solutions, tailored to meet your unique needs.
//           </p>
//           <div className="mt-10 flex flex-wrap justify-center gap-5">
//             <button className="px-8 py-3 rounded-full border border-purple-500/50 hover:bg-purple-500/10 transition font-medium">
//               Learn More
//             </button>
//             <button className="px-8 py-3 rounded-full bg-purple-600 hover:bg-purple-700 transition font-medium shadow-lg shadow-purple-500/20">
//               Get A Quote
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* --- SERVICES SECTION --- */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold mb-4">Our <span className="text-purple-400">Services</span></h2>
//             <p className="text-gray-400 max-w-xl mx-auto">
//               We put your ideas and wishes into unique web projects that inspire you and your customers.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             <ServiceCard 
//               icon={<Settings className="text-purple-400" size={40} />}
//               title="IT/Tech Support"
//               desc="Reliable, round-the-clock IT support that keeps your business running smoothly."
//             />
//             <ServiceCard 
//               icon={<Megaphone className="text-purple-400" size={40} />}
//               title="Digital Marketing"
//               desc="Grow your brand with targeted social media and digital marketing strategies."
//             />
//             <ServiceCard 
//               icon={<Laptop className="text-purple-400" size={40} />}
//               title="Web Development"
//               desc="Engaging websites that captivate your audience and drive conversions."
//             />
//           </div>

//           <div className="mt-16 flex flex-col items-center gap-6">
//             <button className="group flex items-center gap-3 bg-purple-600 px-8 py-4 rounded-full font-bold hover:bg-purple-700 transition">
//               Explore More Services 
//               <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
//             </button>
//             <div className="flex gap-2">
//               <div className="w-2 h-2 rounded-full bg-gray-700" />
//               <div className="w-2 h-2 rounded-full bg-purple-500" />
//               <div className="w-2 h-2 rounded-full bg-gray-700" />
//               <div className="w-2 h-2 rounded-full bg-gray-700" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- RECENT WORKS --- */}
//       <section className="py-24 bg-zinc-950/50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold mb-4">Our <span className="text-purple-400">Recent Works</span></h2>
//             <p className="text-gray-400 max-w-xl mx-auto">
//               We put your ideas and thus your wishes in the form of a unique web project.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {[1, 2, 3].map((item) => (
//               <div key={item} className="group relative aspect-video bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all">
//                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
//                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
//                    <span className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold">View Project</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* --- FOOTER --- */}
//       <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
//         <p>© {new Date().getFullYear()} EmpericTech. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// }

// function ServiceCard({ icon, title, desc }) {
//   return (
//     <div className="group p-8 rounded-[2rem] bg-zinc-900/50 border border-white/5 hover:bg-purple-900/10 hover:border-purple-500/30 transition-all duration-300">
//       <div className="mb-12 h-32 flex items-center justify-center bg-zinc-800/50 rounded-2xl group-hover:scale-105 transition-transform">
//         {icon}
//       </div>
//       <div className="bg-purple-600/90 p-6 rounded-2xl">
//         <h3 className="text-xl font-bold mb-2">{title}</h3>
//         <p className="text-sm text-purple-100/80 leading-relaxed">{desc}</p>
//       </div>
//     </div>
//   );
// }



import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-outline">EMPERICTECH</span>
          <br />
          <span className="hero-highlight">
            Innovate. Integrate. Accelerate.
          </span>
        </h1>

        <p className="hero-description">
          Enhance your business efficiency, optimize operations, and drive growth
          with our cutting-edge IT solutions, tailored to meet your unique needs.
        </p>

        <div className="hero-actions">
          <button className="btn btn-outline">Learn More</button>
          <button className="btn btn-outline">Get A Quote</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
