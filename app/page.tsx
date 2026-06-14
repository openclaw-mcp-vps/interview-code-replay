export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">

      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For Engineering Managers & HR Teams
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Record and Replay<br />
          <span className="text-[#58a6ff]">Coding Interview Sessions</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Capture every keystroke with syntax highlighting, replay sessions at any speed, and get automated scoring reports — so your team makes better hiring decisions.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Recording Interviews
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <div className="text-[#8b949e]"><span className="text-[#ff7b72]">function</span> <span className="text-[#d2a8ff]">twoSum</span><span className="text-[#c9d1d9]">(nums, target) {'{'}</span></div>
          <div className="text-[#c9d1d9] pl-4"><span className="text-[#ff7b72]">const</span> map = <span className="text-[#ff7b72]">new</span> <span className="text-[#79c0ff]">Map</span>();</div>
          <div className="text-[#c9d1d9] pl-4"><span className="text-[#ff7b72]">for</span> (<span className="text-[#ff7b72]">let</span> i = <span className="text-[#79c0ff]">0</span>; i &lt; nums.length; i++) {'{'}</div>
          <div className="text-[#c9d1d9] pl-8"><span className="text-[#ff7b72]">const</span> comp = target - nums[i];</div>
          <div className="text-[#c9d1d9] pl-8"><span className="text-[#ff7b72]">if</span> (map.<span className="text-[#d2a8ff]">has</span>(comp)) <span className="text-[#ff7b72]">return</span> [map.<span className="text-[#d2a8ff]">get</span>(comp), i];</div>
          <div className="text-[#c9d1d9] pl-8">map.<span className="text-[#d2a8ff]">set</span>(nums[i], i);</div>
          <div className="text-[#c9d1d9] pl-4">{'}'}</div>
          <div className="text-[#c9d1d9]">{'}'}</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex gap-2">
              <button className="bg-[#21262d] border border-[#30363d] text-[#58a6ff] text-xs px-3 py-1 rounded">&#9664;&#9664;</button>
              <button className="bg-[#58a6ff] text-[#0d1117] text-xs px-3 py-1 rounded">&#9654;</button>
              <button className="bg-[#21262d] border border-[#30363d] text-[#58a6ff] text-xs px-3 py-1 rounded">&#9654;&#9654;</button>
            </div>
            <span className="text-[#8b949e] text-xs">2x speed · Score: 94/100</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited interview recordings',
              'Real-time syntax highlighting',
              'Replay at 0.5x, 1x, 2x, 4x speed',
              'Automated scoring reports',
              'Code quality & time analysis',
              'Shareable replay links',
              'Team collaboration'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#3fb950] font-bold">&#10003;</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started — $12/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the recording work?',
              a: 'Candidates code in our browser-based editor. Every keystroke is captured with timestamps, so reviewers can replay the entire session exactly as it happened.'
            },
            {
              q: 'How is the automated score calculated?',
              a: 'Scores are based on code correctness, time-to-solution, algorithmic efficiency, and problem-solving approach — giving you an objective baseline for comparison.'
            },
            {
              q: 'Can I share replays with my team?',
              a: 'Yes. Every session gets a shareable link. Team members can watch the replay, leave timestamped comments, and collaborate on hiring decisions.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}
