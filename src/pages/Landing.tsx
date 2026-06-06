import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Cpu, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Landing: React.FC = () => {
  const features = [
    {
      title: "Autonomous Agents",
      desc: "AI agents chain tool calls, analyze inputs, and complete multi-step tasks without human intervention.",
      icon: Cpu,
      shape: "circle" as const,
      color: "red" as const,
    },
    {
      title: "Secure Executions",
      desc: "Every script, database query, and third-party call is executed inside strict sandboxed environments.",
      icon: Shield,
      shape: "square" as const,
      color: "blue" as const,
    },
    {
      title: "Real-Time Tracking",
      desc: "Monitor tool activation steps, payloads, logs, and outputs in an industrial-grade visual timeline.",
      icon: Sparkles,
      shape: "rotated-square" as const,
      color: "yellow" as const,
    }
  ];

  const steps = [
    { num: "01", title: "Write Prompt", desc: "Submit a goal in plain English, like 'Find tasks due today and complete them'." },
    { num: "02", title: "Chain Tools", desc: "Agent analyzes your workflow and compiles a chain of API calls needed." },
    { num: "03", title: "Sandbox Run", desc: "Operations execute within secure channels, parsing output step-by-step." },
    { num: "04", title: "Deliver Output", desc: "Get finalized execution summaries, status reports, and database commits." }
  ];

  return (
    <div className="min-h-screen bg-bauhaus-white flex flex-col overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row border-b-4 border-bauhaus-black min-h-[600px]">
        
        {/* Hero Left (60% Desktop) */}
        <div className="w-full lg:w-[60%] bg-bauhaus-white p-8 lg:p-16 flex flex-col justify-center relative bg-dot-grid">
          {/* Decorative small element */}
          <div className="w-8 h-8 bg-bauhaus-red border-2 border-bauhaus-black mb-6 select-none" />

          <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-bauhaus-black mb-6">
            Automate <br/>Your Tasks <br/>With AI
          </h1>
          <p className="font-medium text-base lg:text-lg text-bauhaus-black/80 max-w-lg mb-8 leading-relaxed">
            AGENTFLOW is a Bauhaus-designed task automation engine. Compose goals, launch secure AI agents, and trace execution chains in real-time.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <Button variant="primary" className="flex items-center gap-2">
                Launch Agent <ArrowRight className="w-4 h-4 stroke-[3]" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline">
                Enter Dashboard
              </Button>
            </Link>
          </div>

          {/* Decorative background shape */}
          <div className="absolute bottom-6 left-6 w-24 h-24 rounded-full border-4 border-bauhaus-black opacity-10 pointer-events-none" />
        </div>

        {/* Hero Right (40% Desktop) */}
        <div className="w-full lg:w-[40%] bg-bauhaus-blue border-t-4 lg:border-t-0 lg:border-l-4 border-bauhaus-black flex items-center justify-center p-8 relative min-h-[350px] overflow-hidden select-none">
          
          {/* Overlapping Bauhaus Geometric Graphic Composition */}
          <div className="relative w-72 h-72">
            
            {/* Yellow Circle (200px) */}
            <div className="absolute top-4 left-4 w-48 h-48 rounded-full bg-bauhaus-yellow border-4 border-bauhaus-black shadow-hard-sm" />
            
            {/* Red Rotated Square (Outline) */}
            <div className="absolute top-16 right-4 w-40 h-40 border-4 border-bauhaus-red bg-transparent rotate-12" />
            
            {/* Centered Black Square with White Triangle inside */}
            <div className="absolute top-[28%] left-[28%] w-32 h-32 bg-bauhaus-black border-4 border-white flex items-center justify-center -rotate-12 shadow-hard-md">
              <div 
                className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[52px] border-b-bauhaus-yellow"
                aria-hidden="true"
              />
            </div>
            
          </div>

        </div>
      </section>

      {/* Yellow Stats Strip */}
      <section className="bg-bauhaus-yellow border-b-4 border-bauhaus-black py-8 select-none">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-bauhaus-black pb-4 md:pb-0 md:pr-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">99.8%</h2>
            <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/80">Agent Accuracy Rate</span>
          </div>
          <div className="border-b-2 md:border-b-0 md:border-r-2 border-bauhaus-black pb-4 md:pb-0 md:pr-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">2.4M+</h2>
            <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/80">Tool Executions Composed</span>
          </div>
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter text-bauhaus-black">&lt; 200MS</h2>
            <span className="text-xs font-bold uppercase tracking-widest text-bauhaus-black/80">API Response Speed</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-bauhaus-white border-b-4 border-bauhaus-black py-16 lg:py-24 bg-dot-grid">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="mb-16 text-left max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest text-bauhaus-red block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tighter text-bauhaus-black">
              Industrial Grade Automation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <Card 
                  key={idx} 
                  cornerShape={f.shape} 
                  cornerColor={f.color}
                  className="flex flex-col items-start gap-4"
                >
                  <div className="bg-bauhaus-white border-2 border-bauhaus-black p-3 shadow-hard-sm">
                    <Icon className="w-6 h-6 text-bauhaus-black stroke-[2.5]" />
                  </div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-bauhaus-black mt-2">
                    {f.title}
                  </h3>
                  <p className="font-medium text-sm text-bauhaus-black/70 leading-relaxed">
                    {f.desc}
                  </p>
                </Card>
              );
            })}
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-bauhaus-red text-white py-16 lg:py-24 border-b-4 border-bauhaus-black relative overflow-hidden select-none">
        
        {/* Large low-opacity circle accent */}
        <div className="absolute bottom-[-50px] right-[-50px] w-96 h-96 rounded-full border-8 border-white/10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="mb-16 max-w-xl">
            <span className="text-xs font-black uppercase tracking-widest text-bauhaus-yellow block mb-2">
              Assembly Order
            </span>
            <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tighter text-white">
              Mechanics of an Agent Run
            </h2>
          </div>

          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-bauhaus-white text-bauhaus-black p-6 border-4 border-bauhaus-black shadow-hard-md flex flex-col justify-between min-h-[200px] hover:-translate-y-1 transition-transform duration-200"
              >
                <div className="flex items-start justify-between">
                  <span className="font-black text-sm uppercase tracking-wider text-bauhaus-red">
                    Step
                  </span>
                  {/* Rotated step number */}
                  <div className="bg-bauhaus-black text-white w-10 h-10 border-2 border-bauhaus-black font-black flex items-center justify-center rotate-12">
                    {step.num}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-bauhaus-black mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-medium text-bauhaus-black/75 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-bauhaus-yellow py-16 lg:py-24 border-b-4 border-bauhaus-black relative overflow-hidden select-none">
        
        {/* Decorative circle at 50% opacity in bottom right */}
        <div className="absolute right-[-40px] bottom-[-40px] w-64 h-64 rounded-full border-[8px] border-bauhaus-black/20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
          <div className="w-12 h-12 bg-bauhaus-blue border-4 border-bauhaus-black mb-6 rotate-45" />

          <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter text-bauhaus-black mb-6 max-w-3xl leading-tight">
            Ready to Automate your pipeline?
          </h2>
          <p className="font-bold text-sm lg:text-base text-bauhaus-black/80 uppercase tracking-widest max-w-lg mb-8">
            Deploy your first automation agent in minutes. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button variant="primary">Create Free Account</Button>
            </Link>
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bauhaus-black text-white py-12 shrink-0">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-bauhaus-red border-2 border-white" />
            <div className="w-4 h-4 rounded-none bg-bauhaus-blue border-2 border-white" />
            <div className="w-4 h-4 rounded-none bg-bauhaus-yellow border-2 border-white rotate-45" />
            <span className="ml-1 font-black uppercase tracking-tight text-lg text-white">
              AgentFlow
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-widest text-bauhaus-muted">
            <a href="#features" className="hover:text-bauhaus-yellow transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-bauhaus-yellow transition-colors">How It Works</a>
            <Link to="/login" className="hover:text-bauhaus-yellow transition-colors">Login</Link>
            <Link to="/register" className="hover:text-bauhaus-yellow transition-colors">Register</Link>
          </div>

          <div className="text-[10px] uppercase font-mono text-white/40 text-center md:text-right">
            &copy; {new Date().getFullYear()} AgentFlow Inc. Form follows function.
          </div>
        </div>
      </footer>
    </div>
  );
};
