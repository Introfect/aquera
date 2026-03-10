import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const featureList = [
  {
    title: 'Instant Profile Intelligence',
    description:
      'See activity, repository quality, and contribution signals for any GitHub account in seconds.',
  },
  {
    title: 'Repository Snapshots',
    description:
      'Scan repos in clean cards with fast pagination to focus on what matters without noise.',
  },
  {
    title: 'Zero Setup Workflow',
    description:
      'No auth, no complex onboarding. Enter a username, inspect details, and move to action quickly.',
  },
];

const statList = [
  { value: '50K+', label: 'Developer Searches' },
  { value: '99.9%', label: 'Route Reliability' },
  { value: '< 2s', label: 'Profile Load Time' },
];

const Home = () => {
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const trimmedInput = input.trim();

  const handleSearch = (event) => {
    event.preventDefault();
    if (!trimmedInput) {
      return;
    }

    navigate(`/profile/${trimmedInput}`);
  };

  return (
    <main className="landing-shell overflow-hidden">
      <div className="landing-glow landing-glow-left" aria-hidden="true" />
      <div className="landing-glow landing-glow-right" aria-hidden="true" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs tracking-[0.18em] uppercase text-slate-300">
              Aquera SaaS Analytics
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-slate-100">
                Ship faster decisions with a cleaner GitHub visibility layer.
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-300">
                Aquera transforms a simple username into profile and repository
                insights, so teams can evaluate developers and projects with
                confidence.
              </p>
            </div>

            <form onSubmit={handleSearch} className="glass-panel p-3 sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label htmlFor="github-id" className="sr-only">
                  GitHub ID
                </label>
                <input
                  id="github-id"
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Enter GitHub username..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm sm:text-base text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                />
                <button
                  type="submit"
                  disabled={!trimmedInput}
                  className="landing-button w-full sm:w-auto px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Analyze Profile
                </button>
              </div>
            </form>

            <div className="flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="pill-tag">Live GitHub Data</span>
              <span className="pill-tag">Repository Breakdown</span>
              <span className="pill-tag">Fast Search Flow</span>
            </div>
          </div>

          <div className="space-y-4 animate-fade-up-delayed">
            <article className="saas-card hover-lift">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-300">Signal Overview</p>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300">
                  Live
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-semibold text-slate-100">
                Developer Health
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Track repo volume, profile completeness, and social proof from a
                single view.
              </p>
            </article>

            <article className="saas-card hover-lift float-slow">
              <p className="text-sm text-slate-300">Engagement Metrics</p>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Profile Readability</span>
                    <span>93%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill w-[93%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Repository Discovery</span>
                    <span>88%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill w-[88%]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Navigation Clarity</span>
                    <span>96%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill w-[96%]" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {statList.map((item) => (
            <article key={item.label} className="saas-card hover-lift animate-fade-up">
              <h3 className="text-3xl font-semibold text-blue-300">{item.value}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {featureList.map((feature) => (
            <article key={feature.title} className="saas-card hover-lift animate-fade-up">
              <h4 className="text-lg font-semibold text-slate-100">
                {feature.title}
              </h4>
              <p className="mt-2 text-sm text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
