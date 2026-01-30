import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Server,
  Database,
  Github,
  Linkedin,
  Mail,
  Code,
  BookOpen,
  Rocket,
  MessageCircle,
  Star,
  Target,
  Zap,
  Globe,
  Terminal,
  Layers,
} from 'lucide-react';

const slides = [
  // Slide 1: Title
  {
    bg: 'bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-white text-center p-8">
        <div className="mb-6">
          <Layers className="w-20 h-20 mx-auto mb-4 animate-pulse" />
        </div>
        <h1 className="text-4xl font-bold mb-4">
          Become a Full Stack Developer
        </h1>
        <h2 className="text-2xl mb-6 text-purple-200">The Real Roadmap 🚀</h2>
        <div className="mt-8 text-lg">
          <p className="font-semibold">Mohit Sojitra</p>
          <p className="text-purple-200">Senior Software Engineer</p>
        </div>
        <div className="mt-6 text-sm text-purple-300">
          <p>RNGPIT | 30th January 2025</p>
          <p>1:00 PM - 3:00 PM</p>
        </div>
      </div>
    ),
  },
  // Slide 2: About Me
  {
    bg: 'bg-gradient-to-br from-slate-800 to-slate-900',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">About Me 👋</h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="bg-slate-700/50 rounded-2xl p-8 max-w-lg">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
                MS
              </div>
              <h3 className="text-2xl font-bold">Mohit Sojitra</h3>
              <p className="text-purple-400">Senior Software Engineer</p>
            </div>
            <div className="space-y-3 text-left">
              <p className="flex items-center gap-3">
                <Rocket className="w-5 h-5 text-green-400" />
                <span>RNGPIT</span>
              </p>
              <p className="flex items-center gap-3">
                <Code className="w-5 h-5 text-blue-400" />
                <span>Microsoft Student Partner</span> |{' '}
                <span> Technical Lead at GirlScript</span>
              </p>
              <p className="flex items-center gap-3">
                <Star className="w-5 h-5 text-yellow-400" />
                <span>Zujo(Video SDK) -&gt; Coverforce</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 3: Agenda
  {
    bg: 'bg-gradient-to-br from-emerald-600 to-teal-700',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">
          What You'll Learn Today 📚
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-6 max-w-2xl">
            {[
              {
                icon: <Globe className="w-8 h-8" />,
                text: 'What is Full Stack?',
              },
              { icon: <Target className="w-8 h-8" />, text: 'Industry Demand' },
              {
                icon: <BookOpen className="w-8 h-8" />,
                text: 'Learning Roadmap',
              },
              {
                icon: <Terminal className="w-8 h-8" />,
                text: 'Problem Solving',
              },
              { icon: <Rocket className="w-8 h-8" />, text: 'Career Tips' },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                text: 'Q&A Session',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/10 rounded-xl p-4 flex items-center gap-4 backdrop-blur"
              >
                <div className="text-emerald-300">{item.icon}</div>
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 4: Quick Poll
  {
    bg: 'bg-gradient-to-br from-orange-500 to-pink-600',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Quick Poll 🎯</h2>
        <p className="text-xl text-center mb-8 text-orange-100">
          What excites you more in coding?
        </p>
        <div className="flex-1 flex items-center justify-center">
          <div className="space-y-4 w-full max-w-md">
            {[
              {
                label: 'A',
                text: 'Frontend (UI/Design)',
                color: 'bg-blue-500',
              },
              {
                label: 'B',
                text: 'Backend (Logic/Data)',
                color: 'bg-green-500',
              },
              {
                label: 'C',
                text: 'Both - Full Stack!',
                color: 'bg-purple-500',
              },
              { label: 'D', text: "Haven't decided yet", color: 'bg-gray-500' },
            ].map((opt, i) => (
              <div
                key={i}
                className={`${opt.color} rounded-xl p-4 flex items-center gap-4 transform hover:scale-105 transition-transform cursor-pointer`}
              >
                <span className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                  {opt.label}
                </span>
                <span className="font-medium">{opt.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 5: Full Stack = ?
  {
    bg: 'bg-gradient-to-br from-blue-600 to-indigo-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">
          What is Full Stack? 🤔
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="bg-blue-500 rounded-xl p-6 text-center">
              <Monitor className="w-12 h-12 mx-auto mb-2" />
              <p className="font-bold">Frontend</p>
              <p className="text-sm text-blue-200">React, Vue</p>
            </div>
            <div className="text-4xl">+</div>
            <div className="bg-green-500 rounded-xl p-6 text-center">
              <Server className="w-12 h-12 mx-auto mb-2" />
              <p className="font-bold">Backend</p>
              <p className="text-sm text-green-200">Node, Express</p>
            </div>
            <div className="text-4xl">+</div>
            <div className="bg-purple-500 rounded-xl p-6 text-center">
              <Database className="w-12 h-12 mx-auto mb-2" />
              <p className="font-bold">Database</p>
              <p className="text-sm text-purple-200">MongoDB, SQL</p>
            </div>
            <div className="text-4xl">=</div>
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-6 text-center">
              <Zap className="w-12 h-12 mx-auto mb-2" />
              <p className="font-bold">Full Stack</p>
              <p className="text-sm">Developer! 🎉</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 6: Frontend vs Backend
  {
    bg: 'bg-gradient-to-br from-slate-800 to-slate-900',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Frontend vs Backend
        </h2>
        <div className="flex-1 flex items-center justify-center gap-8">
          <div className="bg-blue-600/30 border-2 border-blue-500 rounded-2xl p-6 flex-1 max-w-xs">
            <Monitor className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <h3 className="text-xl font-bold text-center mb-4 text-blue-400">
              Frontend
            </h3>
            <ul className="space-y-2 text-sm">
              <li>👁️ What users see</li>
              <li>🎨 Design & UI</li>
              <li>⚡ HTML, CSS, JavaScript</li>
              <li>⚛️ React, Vue, Angular</li>
              <li>📱 Responsive Design</li>
            </ul>
          </div>
          <div className="text-2xl font-bold">VS</div>
          <div className="bg-green-600/30 border-2 border-green-500 rounded-2xl p-6 flex-1 max-w-xs">
            <Server className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <h3 className="text-xl font-bold text-center mb-4 text-green-400">
              Backend
            </h3>
            <ul className="space-y-2 text-sm">
              <li>🧠 Logic & Processing</li>
              <li>🗄️ Database Management</li>
              <li>🟢 Node.js, Python, Java</li>
              <li>🚀 Express, Django, Spring</li>
              <li>🔐 Security & APIs</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 7: MERN Stack
  {
    bg: 'bg-gradient-to-br from-green-600 to-emerald-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-4 text-center">MERN Stack 🔥</h2>
        <p className="text-center text-green-200 mb-6">
          Most Popular in Startups & Companies
        </p>
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-6 max-w-lg">
            <div className="bg-green-700 rounded-xl p-6 text-center">
              <p className="text-4xl mb-2">🍃</p>
              <p className="font-bold text-xl">MongoDB</p>
              <p className="text-sm text-green-200">Database</p>
            </div>
            <div className="bg-gray-700 rounded-xl p-6 text-center">
              <p className="text-4xl mb-2">⚡</p>
              <p className="font-bold text-xl">Express</p>
              <p className="text-sm text-gray-300">Backend Framework</p>
            </div>
            <div className="bg-blue-600 rounded-xl p-6 text-center">
              <p className="text-4xl mb-2">⚛️</p>
              <p className="font-bold text-xl">React</p>
              <p className="text-sm text-blue-200">Frontend Library</p>
            </div>
            <div className="bg-green-800 rounded-xl p-6 text-center">
              <p className="text-4xl mb-2">🟢</p>
              <p className="font-bold text-xl">Node.js</p>
              <p className="text-sm text-green-200">Runtime</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 8: Salary Overview
  // {
  //   bg: 'bg-gradient-to-br from-yellow-500 to-orange-600',
  //   content: (
  //     <div className="flex flex-col h-full text-white p-8">
  //       <h2 className="text-3xl font-bold mb-8 text-center">
  //         Salary Overview 💰
  //       </h2>
  //       <div className="flex-1 flex items-center justify-center">
  //         <div className="w-full max-w-lg space-y-4">
  //           {[
  //             {
  //               exp: 'Fresher',
  //               salary: '₹3-6 LPA',
  //               width: '30%',
  //               color: 'bg-green-500',
  //             },
  //             {
  //               exp: '1-2 Years',
  //               salary: '₹6-12 LPA',
  //               width: '50%',
  //               color: 'bg-blue-500',
  //             },
  //             {
  //               exp: '3-5 Years',
  //               salary: '₹12-25 LPA',
  //               width: '75%',
  //               color: 'bg-purple-500',
  //             },
  //             {
  //               exp: '5+ Years',
  //               salary: '₹25-50+ LPA',
  //               width: '100%',
  //               color: 'bg-pink-500',
  //             },
  //           ].map((item, i) => (
  //             <div key={i} className="bg-white/20 rounded-xl p-4">
  //               <div className="flex justify-between mb-2">
  //                 <span className="font-medium">{item.exp}</span>
  //                 <span className="font-bold">{item.salary}</span>
  //               </div>
  //               <div className="h-3 bg-white/20 rounded-full overflow-hidden">
  //                 <div
  //                   className={`h-full ${item.color} rounded-full`}
  //                   style={{ width: item.width }}
  //                 ></div>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //       <p className="text-center text-sm text-orange-200 mt-4">
  //         *Depends on skills, company & location
  //       </p>
  //     </div>
  //   ),
  // },
  // Slide 9: Learning Roadmap
  {
    bg: 'bg-gradient-to-br from-violet-700 to-purple-900',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Learning Roadmap 🗺️
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {[
              {
                step: '1',
                title: 'Foundation',
                // time: '1-2 months',
                color: 'bg-blue-500',
              },
              {
                step: '2',
                title: 'Frontend',
                // time: '2-3 months',
                color: 'bg-green-500',
              },
              {
                step: '3',
                title: 'Backend',
                // time: '2-3 months',
                color: 'bg-yellow-500',
              },
              {
                step: '4',
                title: 'Database',
                // time: '1 month',
                color: 'bg-red-500',
              },
              {
                step: '5',
                title: 'Projects',
                // time: 'Ongoing',
                color: 'bg-purple-500',
              },
              { step: '6', title: 'Job! 🎉', time: '', color: 'bg-pink-500' },
            ].map((item, i) => (
              <React.Fragment key={i}>
                <div
                  className={`${item.color} rounded-xl p-4 text-center min-w-24`}
                >
                  <div className="bg-white/20 rounded-full w-8 h-8 mx-auto mb-2 flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <p className="font-bold text-sm">{item.title}</p>
                  {item.time && (
                    <p className="text-xs opacity-80">{item.time}</p>
                  )}
                </div>
                {i < 5 && <span className="text-2xl">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 10: Foundation
  {
    bg: 'bg-gradient-to-br from-blue-600 to-blue-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-2 text-center">
          Stage 1: Foundation ✅
        </h2>
        <p className="text-center text-blue-200 mb-6">
          You've already completed this!
        </p>
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4 max-w-lg">
            {[
              { name: 'HTML', desc: 'Structure', done: true },
              { name: 'CSS', desc: 'Styling', done: true },
              { name: 'JavaScript', desc: 'Logic', done: true },
              { name: 'OOPs', desc: 'Concepts', done: true },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/10 rounded-xl p-4 flex items-center gap-3"
              >
                <span className="text-2xl">{item.done ? '✅' : '⬜'}</span>
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-blue-200">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-green-300 font-medium">
          Great start! 🎉
        </p>
      </div>
    ),
  },
  // Slide 11: Frontend Learning
  {
    bg: 'bg-gradient-to-br from-cyan-600 to-blue-700',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Stage 2: Frontend ⚛️
        </h2>
        <div className="flex-1 flex gap-6 items-start justify-center">
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-cyan-300">
              📚 What to Learn:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• React.js (Most Demanded!)</li>
              <li>• State Management</li>
              <li>• Tailwind CSS</li>
              <li>• Responsive Design</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-green-300">
              🔗 Resources:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• react.dev (Official)</li>
              <li>• Hitesh Choudhary 🇮🇳</li>
              <li>• freeCodeCamp</li>
              <li>• Thapa Technical 🇮🇳</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 12: Backend Learning
  {
    bg: 'bg-gradient-to-br from-green-600 to-green-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Stage 3: Backend 🟢
        </h2>
        <div className="flex-1 flex gap-6 items-start justify-center">
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-green-300">
              📚 What to Learn:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• Node.js + Express.js</li>
              <li>• REST APIs</li>
              <li>• Authentication (JWT)</li>
              <li>• Server Deployment</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-yellow-300">
              🔗 Resources:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• The Odin Project</li>
              <li>• Traversy Media</li>
              <li>• Node.js Docs</li>
              <li>• Piyush Garg 🇮🇳</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 13: Database
  {
    bg: 'bg-gradient-to-br from-purple-600 to-purple-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Stage 4: Database 🗄️
        </h2>
        <div className="flex-1 flex gap-6 items-start justify-center">
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-purple-300">
              📚 What to Learn:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• MongoDB (NoSQL)</li>
              <li>• Mongoose ODM</li>
              <li>• Basic SQL</li>
              <li>• Database Design</li>
            </ul>
          </div>
          <div className="bg-white/10 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-pink-300">
              🔗 Resources:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• MongoDB University 🆓</li>
              <li>• W3Schools SQL</li>
              <li>• MongoDB Docs</li>
              <li>• Free Certification! 🎓</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 14: Essential Tools
  {
    bg: 'bg-gradient-to-br from-gray-700 to-gray-900',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Essential Tools 🛠️
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4 max-w-lg">
            {[
              { name: 'Git & GitHub', desc: 'Version Control', icon: '📂' },
              { name: 'VS Code', desc: 'Code Editor', icon: '💻' },
              { name: 'Postman', desc: 'API Testing', icon: '📮' },
              { name: 'Chrome DevTools', desc: 'Debugging', icon: '🔍' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/10 rounded-xl p-4 flex items-center gap-3"
              >
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-sm text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 15: Problem Solving
  {
    bg: 'bg-gradient-to-br from-red-600 to-orange-600',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          When You Get an Error 😅
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-lg space-y-4">
            <div className="bg-white/10 rounded-xl p-4">
              <p className="font-bold text-red-300 mb-2">❌ Wrong Search:</p>
              <p className="font-mono text-sm bg-black/30 p-2 rounded">
                "my code not working please help"
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <p className="font-bold text-green-300 mb-2">✅ Right Search:</p>
              <p className="font-mono text-sm bg-black/30 p-2 rounded">
                "TypeError: Cannot read property 'map' of undefined React"
              </p>
            </div>
            <div className="bg-yellow-500/20 border border-yellow-400 rounded-xl p-4 mt-4">
              <p className="font-bold">💡 Pro Tips:</p>
              <ul className="text-sm mt-2 space-y-1">
                <li>• Copy the exact error message</li>
                <li>• Include the technology name</li>
                <li>• Check Stack Overflow results</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 16: AI Tools
  {
    bg: 'bg-gradient-to-br from-indigo-600 to-violet-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Using AI Tools Smartly 🤖
        </h2>
        <div className="flex-1 flex gap-6 items-start justify-center">
          <div className="bg-green-500/20 border border-green-400 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-green-300">
              ✅ Do This:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• Get errors explained</li>
              <li>• Learn concepts</li>
              <li>• Understand code</li>
              <li>• Generate ideas</li>
            </ul>
          </div>
          <div className="bg-red-500/20 border border-red-400 rounded-xl p-5 flex-1 max-w-xs">
            <h3 className="font-bold text-lg mb-3 text-red-300">
              ❌ Avoid This:
            </h3>
            <ul className="space-y-2 text-sm">
              <li>• Blindly trust output</li>
              <li>• Direct copy-paste</li>
              <li>• Use without understanding</li>
              <li>• Become a "Copy-paste Dev"</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 17: GitHub Profile
  {
    bg: 'bg-gradient-to-br from-gray-800 to-black',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          GitHub = Your Resume 📄
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-lg w-full">
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Github className="w-8 h-8" />
                <span className="font-bold text-xl">Your GitHub Profile</span>
              </div>
              <div className="space-y-3">
                {[
                  {
                    text: 'Green squares matter! 🟩',
                    desc: 'Daily contributions',
                  },
                  {
                    text: 'Good README files 📝',
                    desc: 'Project documentation',
                  },
                  {
                    text: 'Pinned repositories 📌',
                    desc: 'Showcase best projects',
                  },
                  { text: 'Profile README ✨', desc: 'Personal branding' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-gray-800 rounded-lg p-3"
                  >
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 18: Project Ideas
  {
    bg: 'bg-gradient-to-br from-pink-600 to-rose-700',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Project Ideas 💡
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="space-y-4 max-w-lg w-full">
            <div className="bg-green-500/30 rounded-xl p-4">
              <p className="font-bold text-green-300 mb-2">🌱 Beginner:</p>
              <p>Todo App, Calculator, Portfolio Website</p>
            </div>
            <div className="bg-yellow-500/30 rounded-xl p-4">
              <p className="font-bold text-yellow-300 mb-2">🌿 Intermediate:</p>
              <p>Blog, E-commerce, Weather App, Chat App</p>
            </div>
            <div className="bg-red-500/30 rounded-xl p-4">
              <p className="font-bold text-red-300 mb-2">🌳 Advanced:</p>
              <p>Job Board, SaaS Tool, Social Media Clone</p>
            </div>
            <div className="bg-purple-500/30 border-2 border-purple-400 rounded-xl p-4 mt-4">
              <p className="font-bold">💎 Pro Tip:</p>
              <p className="text-sm">
                Solve real problems - build a tool for your college!
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  // Slide 19: Job Platforms
  {
    bg: 'bg-gradient-to-br from-blue-700 to-indigo-900',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Where to Find Jobs/Internships 🎯
        </h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="grid grid-cols-2 gap-4 max-w-lg">
            {[
              {
                name: 'Internshala',
                best: 'Internships',
                color: 'bg-blue-500',
              },
              {
                name: 'LinkedIn',
                best: 'Jobs + Network',
                color: 'bg-blue-600',
              },
              {
                name: 'Naukri',
                best: 'Experienced Roles',
                color: 'bg-purple-500',
              },
              {
                name: 'AngelList',
                best: 'Startup Jobs',
                color: 'bg-orange-500',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`${item.color} rounded-xl p-4 text-center`}
              >
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-sm opacity-80">Best for: {item.best}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 20: Final Tips
  {
    bg: 'bg-gradient-to-br from-emerald-600 to-teal-800',
    content: (
      <div className="flex flex-col h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Final Tips 🎯</h2>
        <div className="flex-1 flex items-center justify-center">
          <div className="space-y-3 max-w-lg">
            {[
              {
                num: '1',
                text: 'Consistency > Intensity',
                desc: 'Learn a little every day',
              },
              {
                num: '2',
                text: 'Build Projects!',
                desc: 'Escape the tutorial hell',
              },
              {
                num: '3',
                text: 'Join Communities',
                desc: 'Discord, Twitter, LinkedIn',
              },
              {
                num: '4',
                text: 'Network Actively',
                desc: 'Connections matter!',
              },
              {
                num: '5',
                text: 'Never Stop Learning',
                desc: 'Tech is always evolving',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/10 rounded-xl p-4 flex items-center gap-4"
              >
                <span className="bg-emerald-500 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                  {item.num}
                </span>
                <div>
                  <p className="font-bold">{item.text}</p>
                  <p className="text-sm text-emerald-200">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  // Slide 21: Q&A
  {
    bg: 'bg-gradient-to-br from-orange-500 to-red-600',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-white p-8">
        <MessageCircle className="w-20 h-20 mb-6" />
        <h2 className="text-4xl font-bold mb-4">Questions? 🙋</h2>
        <p className="text-xl text-orange-200 mb-8">
          Feel free to ask anything!
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <span className="bg-white/20 px-4 py-2 rounded-full">Career</span>
          <span className="bg-white/20 px-4 py-2 rounded-full">Technical</span>
          <span className="bg-white/20 px-4 py-2 rounded-full">Resources</span>
          <span className="bg-white/20 px-4 py-2 rounded-full">Projects</span>
        </div>
      </div>
    ),
  },
  // Slide 22: Connect
  {
    bg: 'bg-gradient-to-br from-slate-800 to-slate-900',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-white p-8">
        <h2 className="text-3xl font-bold mb-8">Let's Connect! 🤝</h2>
        <div className="space-y-4">
          <a
            href="https://www.linkedin.com/in/mohit-sojitra/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 rounded-xl px-8 py-4 flex items-center gap-4 hover:bg-blue-500 transition-colors"
          >
            <Linkedin className="w-6 h-6" />
            <span>@mohit-sojitra</span>
          </a>
          <a
            href="https://github.com/MohitSojitra"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-700 rounded-xl px-8 py-4 flex items-center gap-4 hover:bg-gray-600 transition-colors"
          >
            <Github className="w-6 h-6" />
            <span>@MohitSojitra</span>
          </a>
          <a
            href="mailto:mohitsojitra0@gmail.com"
            className="bg-red-600 rounded-xl px-8 py-4 flex items-center gap-4 hover:bg-red-500 transition-colors"
          >
            <Mail className="w-6 h-6" />
            <span>mohitsojitra0@gmail.com</span>
          </a>
        </div>
        <p className="mt-8 text-slate-400">"Feel free to reach out anytime!"</p>
      </div>
    ),
  },
  // Slide 23: Thank You
  {
    bg: 'bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600',
    content: (
      <div className="flex flex-col items-center justify-center h-full text-white p-8">
        <h1 className="text-5xl font-bold mb-6">Thank You! 🙏</h1>
        <p className="text-xl text-purple-200 mb-4">
          Best of luck on your journey!
        </p>
        <div className="mt-8 space-y-2 text-center">
          <p className="text-lg">Keep Coding 💻</p>
          <p className="text-lg">Keep Learning 📚</p>
          <p className="text-lg">Keep Growing 🌱</p>
        </div>
        <div className="mt-8 bg-white/20 rounded-xl px-6 py-3">
          <p className="font-bold">Start a project today! 🚀</p>
        </div>
      </div>
    ),
  },
];

export default function Presentation() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => Math.min(c + 1, slides.length - 1));
  const prev = () => setCurrent((c) => Math.max(c - 1, 0));

  return (
    <div className="w-full h-screen flex flex-col">
      <div
        className={`flex-1 ${slides[current].bg} transition-all duration-500`}
      >
        {slides[current].content}
      </div>
      <div className="bg-gray-900 px-6 py-3 flex items-center justify-between">
        <button
          onClick={prev}
          disabled={current === 0}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-30 text-white hover:bg-gray-600 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" /> Prev
        </button>
        <span className="text-white font-medium">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={next}
          disabled={current === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 rounded-lg disabled:opacity-30 text-white hover:bg-violet-500 transition-colors"
        >
          Next <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
