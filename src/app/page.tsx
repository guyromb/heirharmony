import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">HeirHarmony</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop emotional family tension preventing rational financial decis</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Co-heirs of inherited real estate (siblings, cousins, multiple beneficiaries) aged 30-55 navigating probate property disputes in the US who preserve family relationships while maximizing financial outcome</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Co-heirs of inherited real estate (siblings, cousins, multiple beneficiaries) aged 30-55 navigating probate property disputes in the US</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Emotional family tension preventing rational financial decisions</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Rent-vs-Sell Financial Simulator with real-time tax implication calculations including stepped-up basis adjustments, capital gains projections, and depreciation recapture modeling</h3><p className="text-slate-400 text-sm">Streamline your workflow with rent-vs-sell financial simulator with real-time tax implication calculations including stepped-up basis adjustments, capital gains projections, and depreciation recapture modeling.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Mortgage Buyout Equity Calculator with cash-flow modeling, refinancing scenario comparisons, and fair payment schedule generation based on ownership percentages</h3><p className="text-slate-400 text-sm">Streamline your workflow with mortgage buyout equity calculator with cash-flow modeling, refinancing scenario comparisons, and fair payment schedule generation based on ownership percentages.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Anonymous Ranked-Choice Voting System with vote-weighting algorithms tied to deed ownership percentages and blind voting mode to reduce family bias</h3><p className="text-slate-400 text-sm">Streamline your workflow with anonymous ranked-choice voting system with vote-weighting algorithms tied to deed ownership percentages and blind voting mode to reduce family bias.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">HeirHarmony</h2><p className="text-slate-300 mb-6">Decision platform that settles inherited property disputes by modeling rent-vs-sell financial scenarios and matching co-</p></div></section>
    </main>
  );
}
