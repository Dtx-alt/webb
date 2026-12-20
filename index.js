/* nebula backdrop used by the starfield and planets */
if(!document.querySelector('.cosmos-backdrop')){const d=document.createElement('div');d.className='cosmos-backdrop';d.setAttribute('aria-hidden','true');d.innerHTML='<i class="cosmos-cloud cloud-a"></i><i class="cosmos-cloud cloud-b"></i><i class="cosmos-cloud cloud-c"></i><i class="cosmos-grid"></i><i class="cosmos-world"></i>';document.body.prepend(d)}
const $=s=>document.querySelector(s);
const setHTML=(selector,html)=>{const el=$(selector);if(el)el.innerHTML=html};
const B=(h,t)=>`<a class="btn ${t||''}" href="${h}" target="_blank" rel="noopener">`;
const svc=[["T","Thought leadership and keynote speaking","I speak at conferences, corporate events, leadership summits, universities, executive retreats, and innovation forums. Each session pairs strategic insight with practical frameworks and storytelling.",["Thought leadership","AI and the economy of the future","Personal and business branding","Strategic and systems thinking","Leadership development","Creativity, innovation, and entrepreneurship"]],
["C","Executive coaching","For founders, executives, entrepreneurs, professionals, and emerging leaders who want to strengthen their thinking, leadership, decision-making, and confidence.",["Strategic thinking","Leadership development","Executive presence","Personal growth","Decision intelligence","Confidence, influence, and performance"]],
["B","Personal brand strategy and consulting","A strong brand shapes how people understand your value. I help individuals and organizations build positioning, communication, and authority that attract opportunities.",["Brand positioning and identity","Messaging and communication","Authority building","Content strategy","Thought leadership","Audience and reputation development"]],
["AI","AI engineering and intelligent automation","I build and implement AI solutions that automate repetitive work, improve workflows, and support better decisions. Technology should create more room for people to do valuable work.",["AI agents and assistants","RAG systems","Custom AI workflow design","Business process automation","AI optimization, consulting, and training","Workflow and prompt engineering"]],
["W","Corporate training and workshops","Practical, customized learning helps teams improve productivity, collaboration, innovation, communication, and AI adoption. Available virtually or in person.",["Customized to organizational goals","Practical frameworks and exercises","Team learning and implementation"]],
["S","Strategic consulting","I help leaders find blind spots, clarify priorities, improve systems, and solve today’s problems in ways that build the ability to meet tomorrow’s challenges.",["Business strategy and growth","Leadership advisory","Innovation and organizational effectiveness","AI integration","Brand positioning"]]];
setHTML('#svc',svc.map(s=>`<div class="card rv"><div class="ico">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join(''));
const pk=[["3-Month Strategic Growth Program","Clarity, strategic direction, and momentum for professionals.","₦150,000","$100",["Personalized coaching roadmap","Bi-weekly one-on-one sessions","Strategic goal planning","Weekly accountability check-ins","Progress reviews","Email and WhatsApp support","Resource library access"]],
["6-Month Leadership & Brand Acceleration","For stronger leadership, personal branding, and business systems.","₦250,000","$165",["Everything in the 3-month program","Weekly coaching sessions","Advanced brand strategy","Leadership development","Quarterly strategic reviews","Priority support","Customized frameworks"],1],
["12-Month Executive Transformation","A long-term strategic partnership for leaders, founders, executives, and entrepreneurs.","₦500,000","$330",["Everything in previous packages","Executive advisory","Unlimited strategy reviews","Brand consulting","AI strategy sessions","High-level decision support","Long-term vision planning","Quarterly performance audits","VIP communication access","Ongoing strategic accountability"]]];
setHTML('#pk',pk.map(p=>`<div class="card rv ${p[5]?'feat':''}">${p[5]?'<span class="tag">Most popular</span>':''}<h3>${p[0]}</h3><p>${p[1]}</p><div class="price">${p[2]} <small>or ${p[3]}</small></div><ul>${p[4].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join(''));
const pr=[["Strategic Evolution","A 30-day private intensive to rebuild how you think, make decisions, manage money, lead, and position yourself for the future economy.","30-day program","https://selar.com/r2tz0skj62"],
["code-RED","An audio guide and workbook for acquiring knowledge, putting it into action, and building the discipline to keep going.","Audio + workbook","https://selar.com/7c57562s06"],
["Creating Control, Defining Your Narrative","A personal-branding book on the psychology of persuasion, storytelling, and storyselling.","Book","https://selar.com/e1156v422f"],
["ADT’s E-library","A library covering self-development, productivity, entrepreneurship, marketing, psychology, politics, geopolitics, history, and more.","E-library","https://selar.com/d5131691l1"],
["Mental Reprogramming","A 30-day journey to question inherited limits, think critically, and make more intentional decisions.","30-day program","https://selar.com/28128e6178"],
["Brand Sovereignty","Strategic positioning for personal and business brands.","Brand guide","https://selar.com/f85k1e1167"]];
const prImg=[["product-strategic-evolution.jpg","#1C2160","Strategic Evolution programme poster"],["product-code-red.jpg","#120000","code-RED audio resource cover"],["product-creating-control.jpg","#F1F1F1","Creating Control, Defining Your Narrative book cover"],["product-adt-library.jpg","#0A1840","ADT library: Wealth of Knowledge"],["product-mental-reprogramming.jpg","#000000","Golden brain artwork for Mental Reprogramming"],["product-brand-sovereignty.jpg","#E6E6E6","Sovereignty book by Ayodele Daniel T."]]; /* same order as pr */
setHTML('#pr',pr.map((p,i)=>`<div class="card rv"><div class="pimg" style="background:${prImg[i][1]}"><img src="${prImg[i][0]}" alt="${prImg[i][2]}" loading="lazy" decoding="async"></div><div class="tags" style="margin:0 0 12px"><span>${p[2]}</span></div><h3>${p[0]}</h3><p>${p[1]}</p>${B(p[3],'ghost').replace('class="btn ghost"','class="btn ghost" style="padding:9px 18px;font-size:.92rem"')}Get it on Selar</a></div>`).join(''));
const sp=[["AI and the future of work","How AI is transforming industries, leadership, productivity, innovation, and decision-making.",["AI for business growth","AI-powered leadership","Building intelligent organizations","AI engineering and automation","Preparing for the future of work"]],["Strategic thinking and decision intelligence","Help leaders look beyond immediate challenges and make stronger long-term decisions.",["Strategic thinking","Pattern recognition","Systems thinking","Decision frameworks","Problem solving"]],["Thought leadership and personal branding","Help professionals become trusted authorities through clarity, influence, and strong ideas.",["Building an influential personal brand","Becoming a thought leader","Authority positioning","Storytelling for influence","Communicating ideas for the future"]],["Leadership and organizational growth","Help organizations build stronger leaders, healthier cultures, and future-ready teams.",["Executive leadership","Team performance","Organizational culture","Innovation leadership","Change management"]],["Entrepreneurship and innovation","Practical ideas for founders building sustainable businesses through strategy, systems, branding, and innovation.",["Building scalable businesses","Business strategy","Innovation thinking","Entrepreneurial leadership"]]];
setHTML('#sp',sp.map(s=>`<div class="card rv"><h3>${s[0]}</h3><p>${s[1]}</p>${s[2]?`<ul>${s[2].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`).join(''));
const pj=[["AI","RAG knowledge assistant","An internal assistant that helps staff find answers across company documents.",["RAG","LLM"],"135deg,#0F1F3A,#2A5CAA","https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=82","Circuit board components representing AI and data systems"],
["AI","Workflow automation suite","A sample workflow for collecting inquiries, following up, and keeping lead information organized.",["Automation","Agents"],"135deg,#12304A,#0E8A8A","https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=82","Business analytics dashboard on a laptop"],
["Brand","Personal brand repositioning","A sample messaging and content plan that helps a founder explain their value clearly.",["Positioning","Content"],"135deg,#3B2A5C,#8A4FB3","https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=82","Creative workspace for shaping a personal brand"],
["Speaking","Leadership summit keynote","A keynote concept about thinking and building for the AI economy.",["Keynote","Leadership"],"135deg,#5C3A12,#D98E1F","https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=82","Microphone and speaker at a live event"],
["Coaching","Executive growth program","A sample leadership plan that combines strategic sessions with accountability.",["Coaching","Strategy"],"135deg,#1C4A3A,#3FA37C","https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=82","Business coaching conversation around a table"],
["Brand","Brand sovereignty framework","A framework for deciding what a brand stands for and how it communicates that value.",["Framework","Identity"],"135deg,#4A1F2E,#C2495F","https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=82","Notebook and pen used to develop a brand strategy"]];
const cats=["All","AI","Brand","Speaking","Coaching"];
setHTML('#chips',cats.map((c,i)=>`<button class="chip ${i?'':'on'}" data-c="${c}">${c==='AI'?'AI engineering':c}</button>`).join(''));
setHTML('#pj',pj.map(p=>`<article class="card proj rv" data-c="${p[0]}"><div class="thw" style="background:linear-gradient(${p[4]})"><img class="th" src="${p[5]}" alt="${p[6]}" loading="lazy" decoding="async"></div><div class="in"><h3>${p[1]}</h3><p>${p[2]}</p><div class="tags">${p[3].map(t=>`<span>${t}</span>`).join('')}</div></div></article>`).join(''));
const chipContainer=$('#chips');if(chipContainer)chipContainer.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.proj').forEach(p=>{p.hidden=!(b.dataset.c==='All'||p.dataset.c===b.dataset.c);p.classList.add('in')})};
const tm=[["Ayodele’s 3-Month Strategic Growth Program changed my life. I gained clarity, direction, and accountability. Highly recommended.","Daniel","3-Month Strategic Growth Program"],["Ayodele trained me personally, and I’m grateful for it. He gave me his time and attention, one-on-one, and invested in me with real care and patience.","Damola","Trained personally by Ayodele"]]; // add more as ["Quote","Name","Role"]
if($('#tm')){if(tm.length){setHTML('#tm',tm.map((t,i)=>`<div class="slide ${i?'':'on'}"><p class="quote">“${t[0]}”</p><div class="who"><div class="av">${t[1][0]}</div><div><b>${t[1]}</b><br><span class="mut" style="font-size:.9rem">${t[2]}</span></div></div></div>`).join(''));setHTML('#dots',tm.map((_,i)=>`<button class="${i?'':'on'}" aria-label="Testimonial ${i+1}"></button>`).join(''));let ci=0;const sl=[...document.querySelectorAll('.slide')],dt=[...document.querySelectorAll('#dots button')];const show=i=>{ci=i;sl.forEach((s,k)=>s.classList.toggle('on',k===i));dt.forEach((d,k)=>d.classList.toggle('on',k===i))};dt.forEach((d,i)=>d.onclick=()=>show(i));if(sl.length>1)setInterval(()=>show((ci+1)%sl.length),6000)}else setHTML('#tm','<div class="card empty"><h3>Client stories are on the way</h3><p>I only publish words that clients and event hosts have approved. Worked with me? Share your experience below.</p></div>')}
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const roles=["Thought leader.","Coach.","Brand consultant.","AI engineer."];
(function(){const el=$('#typed');if(!el)return;if(rm){el.textContent=roles.join(' ');return}let r=0,c=0,del=false;
function t(){const w=roles[r];el.textContent=w.slice(0,c);if(!del&&c<w.length){c++;setTimeout(t,70)}else if(!del){del=true;setTimeout(t,1300)}else if(c>0){c--;setTimeout(t,35)}else{del=false;r=(r+1)%roles.length;setTimeout(t,250)}}t()})();
const C=(id,a)=>setHTML(id,a.map(x=>`<div class="card rv"><h3>${x[0]}</h3><p>${x[1]}</p>${x[2]&&x[2].length?`<ul>${x[2].map(i=>`<li>${i}</li>`).join('')}</ul>`:''}</div>`).join(''));
const F=(id,a)=>setHTML(id,a.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join(''));
const K=(id,a)=>setHTML(id,a.map(x=>`<span>${x}</span>`).join(''));
const S=(id,a)=>setHTML(id,a.map(x=>`<div><h3>${x[0]}</h3><p class="mut" style="font-size:.95rem">${x[1]}</p></div>`).join(''));
C('#pil',[["Thought leadership","I develop frameworks, insights, and strategic perspectives that help leaders navigate change, anticipate what is coming, and become voices people trust."],["Coaching","I help people develop clarity, confidence, strategic decision-making, and the mindset for sustainable growth."],["Brand strategy and consulting","A brand is more than a logo. I help people define their positioning, explain their value, strengthen their authority, and attract opportunities."],["AI engineering","I build and train AI models, automations, and workflows that reduce repetitive tasks, improve decisions, and leave people room for their highest-value work."]]);
K('#ins',["Thought leadership","Personal and business branding","Systems and first-principle thinking","AI engineering and automation","Leadership","Entrepreneurship","Creativity and innovation"]);
C('#int',[["Thought leadership","I create frameworks and conversations that help people understand the systems shaping business, technology, leadership, and human potential."],["Coaching","I help ambitious people build clarity, confidence, strategic direction, and the thinking that leads to better answers."],["Brand strategy","I help people and organizations state who they are, what they stand for, and why their work matters."],["AI engineering","I build AI and RAG systems and workflows that reduce complexity and give organizations a practical advantage."]]);
C('#svc',[["Thought leadership and keynote speaking","I tailor talks for conferences, teams, universities, and leadership events.",["Thought leadership","AI and the economy of the future","Branding, personal and business","Strategic thinking","Systems thinking and pattern recognition","Leadership development","Creativity and innovation","Entrepreneurship"]],["Executive coaching","For leaders who want to make clear decisions, even when things get complicated.",["Strategic thinking","Leadership development","Executive presence","Personal growth","Decision intelligence","Confidence and influence","Productivity and performance"]],["Personal brand strategy and consulting","Clarify your message and help the right people understand the value of your work.",["Brand positioning","Brand identity strategy","Messaging and communication","Authority building","Content strategy","Thought leadership positioning","Audience development","Reputation management"]],["AI engineering and intelligent automation","I design AI tools to automate repetitive tasks and make information easier to find.",["AI agent and assistant development","Retrieval-augmented generation (RAG) systems","Custom AI workflow design","Business process automation","AI system optimization, consulting, and training","Workflow optimization","Prompt engineering"]],["Corporate training and workshops","Practical workshops help teams collaborate and use technology with confidence."],["Strategic consulting","I help leaders sort through a challenge and choose a practical next step.",["Business strategy","Leadership advisory","Innovation","Organizational effectiveness","AI integration","Brand positioning"]]]);
K('#ww',["Founders and entrepreneurs","CEOs and executives","Professionals","Coaches and consultants","Content creators","Educational institutions","Corporate teams","Startups","Non-profit organizations","Government and public sector leaders"]);
C('#ideas',[["Strategic thinking","We’ll consider the consequences and how your choices affect the rest of the system."],["Pattern recognition","Spotting patterns in markets and teams can help you decide what to do next."],["Building a formidable personal brand","Your brand is the impression people take away. Clear, consistent work helps earn trust."],["Artificial intelligence","AI is changing how we work. The question is where it can help you."]]);
K('#cw',["Founders and entrepreneurs","CEOs and executives","Professionals seeking career advancement","Coaches and consultants","Content creators","Thought leaders","Business owners","Corporate leaders","Students with exceptional ambitions","Anyone who wants to build a life and career with intention"]);
C('#cg',[["Strategic thinking","Look past the immediate problem and consider what your choices may mean over time."],["Personal brand development","Get clear on what you do, who it is for, and how you want people to understand your work."],["Leadership development","Build confidence, communicate clearly, and lead in a way that feels true to you."],["Business and entrepreneurial strategy","Improve the way the business runs and find practical ways to grow."],["AI integration","Find useful places for AI in your research, content, everyday workflows, and decision-making."],["Productivity and systems design","Set up simple systems that make it easier to focus and follow through."],["Decision intelligence","Tools for weighing your options and making decisions when the answer isn’t obvious."],["Confidence and execution","Build small habits that help you stop putting things off and keep going when motivation dips."]]);
S('#ph',[["Phase one: assessment and clarity","We start by talking through what you want to change, what’s getting in the way, and what you already have to work with."],["Phase two: strategy design","Then we make a plan around your goals and the time you can realistically commit."],["Phase three: implementation","We meet regularly, work through real situations, and try practical steps between sessions."],["Phase four: optimization","We review what’s working and adjust the plan as your priorities change."]]);
K('#ac',["Personalized growth roadmap","Clear performance milestones","Monthly strategic reviews","Goal accountability check-ins","Implementation feedback","Habit and consistency monitoring","Resources, templates, frameworks, and worksheets","Direct communication support (within agreed response times)"]);
F('#cfq',[["Is this coaching personalized?","Yes. We’ll shape the coaching around your goals and the challenges you’re facing."],["Are sessions virtual or physical?","Most sessions are online. We can discuss meeting in person if that works better and is practical."],["How often do we meet?","It depends on the plan you choose. You’ll find the schedule in the package details."],["Do you provide assignments?","Yes. I’ll share exercises and small action steps so you can put what we discuss into practice."],["Can organizations enroll their leaders?","Yes. I can shape coaching or leadership sessions for a team or organization."]]);
C('#ca',[["AI strategy","Explore where AI can help, which tasks could be automated, and what your team will need to use it well."],["Personal branding","Clarify your positioning, sharpen your message, and share your expertise with confidence."],["Business strategy","Work through growth plans, business models, operations, and the systems that support them."],["Leadership development","Support leaders with decisions, communication, team culture, and the responsibilities of the role."],["Organizational strategy","Look at how the team works together, where work gets stuck, and what could make things run more smoothly."],["Content and thought leadership","Plan useful content you can keep making, and build a reputation around what you know."],["Systems and productivity","Create workable routines and processes that help people get things done with less friction."]]);
C('#cv',[["One-hour strategic consultation","A focused, high-impact session to solve a specific challenge or get expert guidance on a defined goal.",["Best for: business owners, entrepreneurs, and professionals","Brand development, AI strategy, career direction, business challenges, marketing, or leadership","60-minute private consultation","Pre-session questionnaire and live problem solving","Personalized recommendations and action plan","Optional recording and follow-up summary"]],["Two-hour deep dive consultation","A longer session for detailed planning, connected questions, or in-depth business analysis.",["Best for: business strategy, brand positioning, AI implementation, leadership challenges, startup planning, growth, and business systems","120-minute strategy session","Strategic assessment and business analysis","Customized roadmap and actionable recommendations","Session recording and implementation framework","7-day email support"]]]);
K('#ps',["Companies","Corporate organizations","Executive leadership teams","Startups","Government agencies","NGOs","Educational institutions","Faith-based organizations","Boards and management teams"]);
K('#pt',["Business strategy and growth","AI transformation","Organizational development","Leadership strategy","Team performance","Executive decision-making","Innovation strategy","Personal branding for executives","Digital transformation","Productivity systems","Change management","Strategic planning"]);
K('#pi',["Pre-consultation discovery meeting","Organizational needs assessment","On-site consultation","Strategic advisory","Leadership discussions","Practical recommendations","Written strategy summary","Action plan","Post-consultation report"]);
K('#ad',["Executive leadership","Business growth","AI transformation","Organizational design","Innovation strategy","Brand positioning","Operational excellence","Digital transformation","Executive decision support"]);
S('#cp',[["Step 1: submit an inquiry","Tell me a little about what you’re working on and what you’d like help with."],["Step 2: discovery review","I’ll read your note and suggest a format that fits what you need."],["Step 3: schedule your session","If it looks like a fit, we’ll choose a time. Your booking is confirmed once payment is complete."],["Step 4: strategic consultation","We’ll focus on your question, talk through your options, and agree on practical next steps."],["Step 5: next steps","Afterward, I’ll send you a short summary of what we discussed and the next steps."]]);
F('#qfq',[["Are consultations different from coaching?","A consultation addresses one specific question; coaching gives you ongoing support toward broader goals."],["Are consultations confidential?","Yes. I treat what you share with care and keep our conversation confidential."],["Can my team attend?","Yes. We can include the people who need to be part of the conversation."],["Do you travel for consultations?","Yes. I can travel for in-person sessions. We’ll discuss travel and accommodation when planning the booking."],["Can consultations be customized?","Yes. We’ll shape the session around your goals and the context you’re working in."]]);
C('#se',[["1. Mental reconstruction","Build focus, manage your reactions, and make decisions with a clearer head."],["2. Strategic thinking development","Look at situations from different angles, notice patterns, and think through what might happen next."],["3. Financial awareness and positioning","Get more comfortable with money decisions, notice opportunities, and understand the changes affecting the economy."],["4. Business and leadership","Learn how businesses grow, how leaders make decisions, and how good systems and communication help teams move forward."],["5. Geopolitical awareness","Explore how events around the world affect countries, industries, businesses, and everyday life."],["6. Future transition preparation","Think about the skills and choices that can help you adapt as work and the economy change."],["7. Internal discipline building","Build routines that make it easier to focus, manage distractions, and follow through."],["8. High-level exposure","Step back from old assumptions and look at the wider picture."]]);
K('#sf',["Entrepreneurs","Creatives","Leaders","Students","Professionals","Thinkers","Visionaries","People seeking mental transformation","People preparing for the future economy","People who want to think beyond the average"]);
K('#sn',["People looking for entertainment","Anyone unwilling to think deeply","People seeking shortcuts","Anyone unwilling to apply pressure to themselves"]);
C('#cr',[["R: Reading","Read with more purpose and keep track of the ideas you want to remember."],["E: Execution","Choose one thing you’ve learned and put it into practice."],["D: Discipline","Make routines easier to keep, even when your week gets busy."]]);
K('#el',["Self development","Productivity","Entrepreneurship","Marketing","Mental reprogramming","Philosophy","Psychology","Politics","Geopolitics","History","Biographies","Autobiographies"]);
C('#sp',[["AI and the future of work","A practical look at how AI is changing work, leadership, and everyday decisions.",["AI for business growth","AI-powered leadership","Building intelligent organizations","AI engineering and automation","Preparing for the future of work"]],["Strategic thinking and decision intelligence","Ways for leaders to step back, consider the bigger picture, and make thoughtful decisions.",["Strategic thinking","Pattern recognition","Systems thinking","Decision-making frameworks","Problem solving"]],["Thought leadership and personal branding","How to share your expertise clearly and earn trust in your field.",["Building an influential personal brand","Becoming a thought leader","Authority positioning","Storytelling for influence","Sharing ideas that help people think about what comes next"]],["Leadership and organizational growth","Helping teams strengthen leadership, work well together, and adapt to change.",["Executive leadership","Team performance","Organizational culture","Innovation leadership","Change management"]],["Entrepreneurship and innovation","Ideas and practical tools for founders working on strategy, systems, branding, and growth.",["Building scalable businesses","Business strategy","Innovation thinking","Entrepreneurial leadership"]]]);
K('#sw',["Corporate organizations","Executive teams","Startups","Government institutions","Universities","Professional associations","Faith-based organizations","Youth conferences","Leadership summits","Innovation forums","Entrepreneurial communities"]);
C('#spk',[["Keynote presentation","30 to 90 minutes. Investment: custom quote.",["Discovery call","Customized presentation","Audience Q&A","Presentation materials","Event support"]],["Workshop","2 to 4 hours. Investment: custom quote.",["Customized workshop","Interactive activities","Practical frameworks","Resource materials","Q&A session"]],["Executive leadership session","A private working session for executives, boards, or leadership teams. Fee depends on the scope.",["Leadership advisory","Executive discussion","Strategic facilitation","Customized frameworks","Action plan"]],["Corporate transformation program","A series of sessions over several weeks or months. I’ll prepare a proposal once we’ve discussed what you need.",["Leadership development","AI adoption","Organizational strategy","Innovation training","Executive coaching","Team development"]]]);
F('#sfq',[["Do you customize every keynote?","Yes. I’ll ask about your audience and goals, then shape the talk to fit the event."],["Do you travel internationally?","Yes. I speak locally and internationally. We’ll discuss travel details when we plan the event."],["Are virtual speaking engagements available?","Yes. I can deliver keynotes, workshops, executive sessions, and masterclasses online."],["Can organizations book multiple sessions?","Yes. We can plan a series of workshops, coaching sessions, or leadership development work if one session isn’t enough."]]);
C('#hc',[["Strategic consulting","I help leaders think through business strategy, team structure, growth, and the decisions that come with change."],["Executive and personal coaching","Ongoing support with leadership, decision-making, personal branding, and career growth."],["Speaking engagements","Keynotes and conversations for conferences, company events, workshops, masterclasses, and panels."],["AI engineering and automation","Help planning and building AI tools, agents, and workflows that fit the way your business works."],["Brand strategy and positioning","Help with personal branding, messaging, and sharing your ideas with the people who need to hear them."],["Partnerships and collaborations","I’m open to thoughtful partnerships, interviews, podcasts, and projects with a clear purpose."]]);
F('#gfq',[["How soon will I receive a response?","Most inquiries receive a response within 6 to 48 business hours."],["Do you work with international clients?","Yes. I work with individuals and organizations across different countries, both virtually and in person."],["Can I book multiple services?","Yes. Coaching, consulting, speaking, AI implementation, and brand strategy can be combined into a tailored engagement."],["Do you offer customized solutions?","Yes. Every individual and organization has different goals, so the work can be shaped around your specific objectives."]]);
const bg=$('#burger'),mn=$('#menu');
const scrim=document.createElement('div');scrim.id='menu-scrim';scrim.setAttribute('aria-hidden','true');document.body.appendChild(scrim);
const compactNav=()=>window.matchMedia('(max-width: 1000px)').matches;
const setMenu=open=>{const compact=compactNav();mn.classList.toggle('open',compact&&open);bg.setAttribute('aria-expanded',String(compact&&open));bg.setAttribute('aria-label',compact&&open?'Close navigation menu':'Open navigation menu');mn.setAttribute('aria-hidden',String(compact&&!open))};
setMenu(false);
bg.addEventListener('click',()=>{if(compactNav())setMenu(bg.getAttribute('aria-expanded')!=='true')});
mn.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(compactNav()&&!e.target.closest('.site-nav'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
window.addEventListener('resize',()=>setMenu(false));
const FORM_ENDPOINT=''; // optional: paste a Formspree URL (https://formspree.io/f/xxxx) to receive messages by email automatically
const WA='2349030150398',MAIL='danielayodele003@gmail.com';
document.querySelectorAll('form[data-send]').forEach(form=>{let via='wa';form.querySelectorAll('button[data-via]').forEach(b=>b.onclick=()=>via=b.dataset.via);
form.onsubmit=async e=>{e.preventDefault();const fs=form.querySelector('.fs'),sub=form.dataset.send;
const body=[...form.elements].filter(el=>el.name&&(el.type!=='checkbox'||el.checked)).map(el=>{const l=el.closest('label'),t=l&&l.childNodes[0].nodeType===3?l.childNodes[0].textContent.trim():el.name;return t+': '+(el.value||'-')}).join('\n');
if(FORM_ENDPOINT){try{const r=await fetch(FORM_ENDPOINT,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(r.ok){fs.textContent='Thank you. Your message has been sent.';form.reset();return}}catch(_){}fs.textContent='Could not send automatically. Please try WhatsApp or email.';return}
if(via==='mail'){fs.textContent='Opening your email app. Press send there to finish.';location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body)}
else{fs.textContent='WhatsApp is opening with your message. Press send there to finish.';window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(sub+'\n\n'+body),'_blank')}}});
const yearElement=$('#yr');if(yearElement)yearElement.textContent=new Date().getFullYear();

/* ===== intro: progress bar, first-visit curtain, hero word drop ===== */
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const pb=document.createElement('div');pb.id='prog';document.body.prepend(pb);
addEventListener('scroll',()=>{pb.style.width=(scrollY/((root.scrollHeight-innerHeight)||1)*100)+'%'},{passive:true});
if(RM)return;
let first=false,warped=false;
try{first=!sessionStorage.getItem('adtc');sessionStorage.setItem('adtc','1');warped=sessionStorage.getItem('adt-warp')==='1';sessionStorage.removeItem('adt-warp')}catch(e){}
window.__arrivedByWarp=warped;
root.style.setProperty('--h0',first?'1.2s':'0s');
if(first){const c=document.createElement('div');c.id='curtain';c.innerHTML='<span><i>∞</i>ADT</span>';document.body.append(c);setTimeout(()=>c.classList.add('go'),700);setTimeout(()=>c.remove(),2000)}
const h=document.querySelector('#hero');
if(h){const t=h.querySelector('h1');if(t)t.innerHTML=t.textContent.trim().split(' ').map((w,i)=>`<span class="w" style="--k:${i}">${w}</span>`).join(' ');
h.querySelectorAll('.tw,.lead,.row').forEach((e,i)=>{e.classList.add('hx');e.style.setProperty('--k',i+3)});
h.querySelectorAll('.hp span').forEach((s,i)=>{s.classList.add('hpx');s.style.setProperty('--i',i)})}
})();

/* ===== GALAXY FLIGHT: content flies in from different places as you scroll =====
   Every .rv element is scrubbed by scroll position: it starts far away (off to a side,
   deep in the distance, spinning or tipped over) and settles into place as it reaches
   the middle of the screen. Scroll back up and it flies back out. */
(function(){
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.fcols>div,.fb').forEach(e=>e.classList.add('rv'));
const all=[...document.querySelectorAll('.rv')];
const reveal=()=>all.forEach(e=>{e.classList.add('fl','in');e.style.cssText='';e.querySelectorAll&&e.classList.contains('stack')&&[...e.children].forEach(s=>{s.classList.add('fl');s.style.cssText=''})});
if(RM){reveal();return}
try{init()}catch(err){console.error('flight fallback',err);reveal()}

function init(){
/* flight paths: x/y in px, s = start scale, rx/ry/rz = start tilt in deg, b = start blur in px */
const F={
 L:{x:-300,y:90,s:.55,rx:0,ry:42,rz:-8,b:6},
 R:{x:300,y:90,s:.55,rx:0,ry:-42,rz:8,b:6},
 D:{x:0,y:30,s:.26,rx:0,ry:0,rz:0,b:16},
 T:{x:0,y:-200,s:.7,rx:-50,ry:0,rz:0,b:6},
 U:{x:0,y:190,s:.8,rx:62,ry:0,rz:0,b:4},
 SL:{x:-200,y:-150,s:.4,rx:0,ry:0,rz:-70,b:10},
 SR:{x:200,y:-150,s:.4,rx:0,ry:0,rz:70,b:10},
 BL:{x:-230,y:210,s:.5,rx:30,ry:30,rz:-12,b:8},
 BR:{x:230,y:210,s:.5,rx:30,ry:-30,rz:12,b:8},
 GL:{x:-170,y:50,s:.9,rx:0,ry:28,rz:-1.5,b:6},
 GR:{x:170,y:50,s:.9,rx:0,ry:-28,rz:1.5,b:6}
};
const cols=P=>{const g=getComputedStyle(P);return g.display==='grid'?Math.max(1,g.gridTemplateColumns.split(' ').filter(v=>v&&v!=='none').length):1};
const docTop=el=>{let t=0,n=el;while(n){t+=n.offsetTop;n=n.offsetParent}return t};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

function pick(el,n){
 const P=el.parentElement;
 if(el.matches('.card.cta,.fb'))return F.D;
 if(el.matches('h2,.section-kicker,.nav-section-title'))return F.D;
 if(el.matches('h3'))return n%2?F.SR:F.SL;
 if(el.matches('.quote'))return F.L;
 if(el.matches('.card')){
  const c=cols(P),i=[...P.children].indexOf(el),col=i%c,row=Math.floor(i/c),odd=row%2;
  if(c===1)return[F.BL,F.BR,F.U][row%3];
  if(c===2)return col?(odd?F.BR:F.R):(odd?F.BL:F.L);
  return col===0?(odd?F.BL:F.L):col===c-1?(odd?F.BR:F.R):(odd?F.T:F.U);
 }
 if(P.classList.contains('split'))return P.children[0]===el?F.L:F.R;
 if(el.matches('details'))return n%2?F.R:F.L;
 if(el.matches('form'))return F.R;
 if(el.matches('.sc,.steps,.row,.chips,.soc,.faq-index'))return F.U;
 if(el.matches('.fcols>div'))return n%2?F.BR:F.BL;
 return n%2?F.GR:F.GL;
}
const chipFlight=i=>{const a=i*2.399,d=230+(i*53)%210;return{x:Math.cos(a)*d,y:Math.sin(a)*d,s:.15,rx:0,ry:0,rz:((i*37)%90)-45,b:4}};

const items=[];
all.forEach((el,n)=>{
 if(el.classList.contains('stack')){
  el.classList.add('fl','in');
  [...el.children].forEach((s,i)=>{s.classList.add('fl');items.push({el:s,i,chip:true,p:-1})});
  return;
 }
 el.classList.add('fl');items.push({el,n,p:-1});
});


let maxScroll=0;
function recalc(){
 maxScroll=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 items.forEach(it=>{
  it.top=docTop(it.el);
  it.f=it.chip?chipFlight(it.i):pick(it.el,it.n);
 });
 it_frame(true);
}
function it_frame(force){
 const sy=scrollY,vh=innerHeight;
 for(const it of items){
  const el=it.el;
  if(it.done||el.hidden)continue;
  const yMin=it.top-maxScroll;                   /* lowest the element can ever get on screen */
  const end=Math.max(vh*.6,yMin+4);               /* settled position */
  const start=Math.max(end+vh*.05,Math.min(vh*.99,end+vh*.38));
  let y=it.top-sy;if(it.chip)y+=(it.i%7)*vh*.035;
  const p=Math.max(it.p,clamp((start-y)/(start-end),0,1));
  if(!force&&Math.abs(p-it.p)<.002)continue;
  it.p=p;
  if(p>=1){el.style.translate=el.style.scale=el.style.rotate=el.style.opacity=el.style.filter='';el.classList.add('in');it.done=true;el.style.willChange='auto';continue}
  const k=Math.pow(1-p,3),f=it.f;
  el.style.translate=(f.x*k).toFixed(1)+'px '+(f.y*k).toFixed(1)+'px';
  el.style.scale=(1-(1-f.s)*k).toFixed(3);
  const rx=f.rx*k,ry=f.ry*k,rz=f.rz*k,m=Math.hypot(rx,ry,rz);
  el.style.rotate=m>.05?rx.toFixed(3)+' '+ry.toFixed(3)+' '+rz.toFixed(3)+' '+m.toFixed(2)+'deg':'none';
  el.style.opacity=Math.min(1,p*2.1).toFixed(3);
  el.style.filter=f.b*k>.4?'blur('+(f.b*k).toFixed(1)+'px)':'none';
  if(!it.chip)el.classList.toggle('in',p>.55);
 }
 heroFlight(sy);
}

/* the hero itself flies past you as you leave it */
const hero=document.querySelector('#hero,.page-hero');
const heroCopy=document.querySelector('.hcopy,.page-hero-copy');
const heroArt=document.querySelector('.portrait-frame,.page-hero-art');
const isHome=document.body.dataset.page==='home';
function heroFlight(sy){
 if(!hero)return;
 const hp=clamp(sy/(hero.offsetHeight*.85),0,1);
 if(heroCopy){
  heroCopy.style.translate=hp?'0 '+(-hp*70).toFixed(1)+'px':'';
  heroCopy.style.scale=hp?(1+hp*.14).toFixed(3):'';
  heroCopy.style.opacity=hp?Math.max(0,1-hp*1.15).toFixed(3):'';
  heroCopy.style.filter=hp>.05?'blur('+(hp*5).toFixed(1)+'px)':'';
 }
 if(heroArt){
  heroArt.style.translate=hp?'0 '+(hp*110).toFixed(1)+'px':'';
  heroArt.style.scale=hp?(isHome?1-hp*.1:1+hp*.28).toFixed(3):'';
  heroArt.style.opacity=hp?Math.max(0,1-hp*(isHome?.8:1.1)).toFixed(3):'';
 }
}

let tick=false;
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;it_frame(false)})}},{passive:true});
let rt=0;const debounced=()=>{clearTimeout(rt);rt=setTimeout(recalc,120)};
addEventListener('resize',debounced);
addEventListener('load',debounced);
if(window.ResizeObserver)new ResizeObserver(debounced).observe(document.body);
const chips=document.querySelector('#chips');if(chips)chips.addEventListener('click',()=>requestAnimationFrame(()=>requestAnimationFrame(recalc)));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(debounced);
addEventListener('pageshow',e=>{
 if(!e.persisted)return;
 items.forEach(it=>{it.done=false;it.p=-1;it.el.style.willChange='';if(!it.chip)it.el.classList.remove('in')});
 recalc();
});
recalc();
}
})();

/* ===== headings that always fit their space ===== */
(function(){
function fit(){
 document.querySelectorAll('.page-title').forEach(t=>{
  t.style.fontSize='';const avail=t.clientWidth;if(!avail)return;
  let fs=parseFloat(getComputedStyle(t).fontSize),n=0;
  while(t.scrollWidth>avail+.5&&fs>20&&n++<80){fs*=.96;t.style.fontSize=fs.toFixed(1)+'px'}
 });
 const h=document.querySelector('#home #hero h1');
 if(h){
  h.style.fontSize='';const avail=h.clientWidth,words=[...h.querySelectorAll('.w')];
  if(avail&&words.length){
   let fs=parseFloat(getComputedStyle(h).fontSize),n=0;
   const widest=()=>Math.max(...words.map(w=>w.offsetWidth));
   while(widest()>avail-2&&fs>24&&n++<80){fs*=.96;h.style.fontSize=fs.toFixed(1)+'px'}
  }
 }
 document.querySelectorAll('h2.nav-section-title').forEach(g=>{
  const len=(g.dataset.w||g.textContent).trim().length||1,avail=(g.parentElement&&g.parentElement.clientWidth)||innerWidth;
  g.style.setProperty('--ghost',Math.max(26,Math.min(130,avail/(len*.62))).toFixed(0)+'px');
 });
}
let t=0;const later=()=>{clearTimeout(t);t=setTimeout(fit,100)};
fit();
addEventListener('resize',later);addEventListener('load',later);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
})();



document.querySelectorAll('h2.nav-section-title').forEach(h=>h.dataset.w=h.textContent.trim());
if(document.body.dataset.page!=='home'){const k=['Thought leadership','Coaching','Brand strategy','AI engineering','Consulting','Public speaking','Systems thinking'].map(t=>`<span>${t}</span>`).join('');const tk=document.createElement('div');tk.className='tk';tk.setAttribute('aria-hidden','true');tk.innerHTML='<div>'+k+k+'</div>';document.querySelector('header').after(tk)}
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});

// ===== Premium pointer and menu motion (fine-pointer devices only) =====
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.querySelectorAll('.site-nav li').forEach((item,index)=>item.style.setProperty('--menu-index',index));
  const syncHeader=()=>document.body.classList.toggle('is-scrolled',scrollY>18);
  syncHeader();
  addEventListener('scroll',syncHeader,{passive:true});
  if(reduce||!fine)return;

  document.querySelectorAll('.card:not(.cta)').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.setProperty('--tilt-x',(x*5).toFixed(2)+'deg');
      card.style.setProperty('--tilt-y',(-y*5).toFixed(2)+'deg');
    });
    card.addEventListener('pointerleave',()=>{
      card.style.setProperty('--tilt-x','0deg');
      card.style.setProperty('--tilt-y','0deg');
    });
  });

  document.querySelectorAll('.btn').forEach(button=>{
    button.addEventListener('pointermove',event=>{
      const rect=button.getBoundingClientRect();
      const x=(event.clientX-rect.left-rect.width/2)/rect.width*8;
      const y=(event.clientY-rect.top-rect.height/2)/rect.height*6;
      button.style.setProperty('--mag-x',x.toFixed(1)+'px');
      button.style.setProperty('--mag-y',y.toFixed(1)+'px');
    });
    button.addEventListener('pointerleave',()=>{
      button.style.removeProperty('--mag-x');
      button.style.removeProperty('--mag-y');
    });
  });

  const hero=document.querySelector('.hero2');
  if(hero)hero.addEventListener('pointermove',event=>{
    const rect=hero.getBoundingClientRect();
    hero.style.setProperty('--pointer-x',((event.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
    hero.style.setProperty('--pointer-y',((event.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
  });
  const frame=document.querySelector('.frame');
  if(frame){
    frame.addEventListener('pointermove',event=>{
      const rect=frame.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      frame.style.setProperty('--frame-ry',(x*5).toFixed(2)+'deg');
      frame.style.setProperty('--frame-rx',(-y*5).toFixed(2)+'deg');
    });
    frame.addEventListener('pointerleave',()=>{
      frame.style.setProperty('--frame-rx','0deg');
      frame.style.setProperty('--frame-ry','0deg');
    });
  }
})();
// ===== Full page interaction system =====
(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;

  if(fine&&!reduced){
    const aura=document.createElement('div');
    aura.id='pointer-aura';
    document.body.appendChild(aura);
    let px=0,py=0,queued=false;
    addEventListener('pointermove',event=>{
      if(event.pointerType==='touch')return;
      px=event.clientX;py=event.clientY;
      if(queued)return;
      queued=true;
      requestAnimationFrame(()=>{
        aura.style.transform='translate3d('+px+'px,'+py+'px,0)';
        queued=false;
      });
    },{passive:true});
    document.addEventListener('pointerover',event=>{
      if(event.target.closest('a,button,.proj,.card'))aura.classList.add('is-active');
    });
    document.addEventListener('pointerout',event=>{
      if(event.target.closest('a,button,.proj,.card')&&!event.relatedTarget?.closest('a,button,.proj,.card'))aura.classList.remove('is-active');
    });
  }

  const menu=document.querySelector('#menu');
  if(menu){
    new MutationObserver(()=>document.body.classList.toggle('menu-open',menu.classList.contains('open')))
      .observe(menu,{attributes:true,attributeFilter:['class']});
  }

  const portal=document.createElement('div');
  portal.id='page-portal';
  document.body.appendChild(portal);
  if(!reduced)document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(link.target&&link.target!=='_self'||link.hasAttribute('download'))return;
    let destination;
    try{destination=new URL(link.href,location.href)}catch(_){return}
    if(destination.protocol!==location.protocol||destination.origin!==location.origin)return;
    if(destination.pathname===location.pathname||destination.hash)return;
    event.preventDefault();
    portal.style.setProperty('--portal-x',event.clientX+'px');
    portal.style.setProperty('--portal-y',event.clientY+'px');
    document.body.classList.add('leaving');
    portal.classList.add('cover');
    if(window.__warp)window.__warp.boost(1);
    try{sessionStorage.setItem('adt-warp','1')}catch(_){}
    setTimeout(()=>location.assign(destination.href),700);
  });

  addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');portal.classList.remove('cover')}});

  const sections=[...document.querySelectorAll('main > section[id]')];
  if(sections.length>1){
    const rail=document.createElement('nav');
    rail.className='section-rail';
    rail.setAttribute('aria-label','Sections on this page');
    const buttons=sections.map((section,index)=>{
      const heading=section.querySelector('.nav-section-title,h1,h2,h3');
      const label=heading?heading.textContent.trim():section.id.replace(/[-_]/g,' ');
      const button=document.createElement('button');
      button.type='button';button.dataset.label=label;
      button.setAttribute('aria-label','Scroll to '+label);
      if(index===0)button.setAttribute('aria-current','location');
      button.addEventListener('click',()=>section.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'}));
      rail.appendChild(button);
      return button;
    });
    document.body.appendChild(rail);
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(!visible)return;
      const index=sections.indexOf(visible.target);
      buttons.forEach((button,i)=>{
        if(i===index)button.setAttribute('aria-current','location');
        else button.removeAttribute('aria-current');
      });
    },{threshold:[.15,.35,.55]});
    sections.forEach(section=>observer.observe(section));
  }

  const portfolio=document.querySelector('#pj');
  if(portfolio){
    const modal=document.createElement('div');
    modal.className='project-modal';
    modal.setAttribute('aria-hidden','true');
    modal.innerHTML='<div class="project-modal-backdrop" data-project-close></div><section class="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><button class="project-close" type="button" aria-label="Close project preview" data-project-close>×</button><div class="project-visual"><img alt=""></div><div class="project-copy"><p class="project-kicker">PORTFOLIO / CONCEPT STUDY</p><h2 id="project-modal-title"></h2><p class="project-description"></p><div class="project-tags"></div><p class="project-disclaimer">Illustrative concept example — not a client case study.</p><a class="btn" href="contact.html">Discuss a similar idea <span aria-hidden="true">↗</span></a></div></section>';
    document.body.appendChild(modal);
    const dialog=modal.querySelector('.project-dialog');
    const close=modal.querySelector('.project-close');
    const img=modal.querySelector('.project-visual img');
    const title=modal.querySelector('#project-modal-title');
    const description=modal.querySelector('.project-description');
    const tags=modal.querySelector('.project-tags');
    let returnFocus=null;
    const closeModal=()=>{
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden','true');
      document.body.classList.remove('project-open');
      if(returnFocus&&returnFocus.isConnected)returnFocus.focus();
    };
    const openModal=card=>{
      returnFocus=card;
      const thumb=card.querySelector('img');
      img.src=thumb?thumb.currentSrc||thumb.src:'';
      img.alt=thumb?thumb.alt:'';
      title.textContent=card.querySelector('h3')?.textContent.trim()||'Project concept';
      description.textContent=card.querySelector('.in > p')?.textContent.trim()||'';
      tags.replaceChildren(...[...card.querySelectorAll('.tags span')].map(tag=>{
        const pill=document.createElement('span');pill.textContent=tag.textContent;return pill;
      }));
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
      document.body.classList.add('project-open');
      close.focus();
    };
    portfolio.querySelectorAll('.proj').forEach(card=>{
      card.setAttribute('tabindex','0');
      card.setAttribute('role','button');
      const name=card.querySelector('h3')?.textContent.trim()||'project';
      card.setAttribute('aria-label','Open concept preview: '+name);
    });
    portfolio.addEventListener('click',event=>{
      if(event.target.closest('a,button'))return;
      const card=event.target.closest('.proj');
      if(card)openModal(card);
    });
    portfolio.addEventListener('keydown',event=>{
      if(event.target.closest('.proj')&&(event.key==='Enter'||event.key===' ')){
        event.preventDefault();openModal(event.target.closest('.proj'));
      }
    });
    modal.addEventListener('click',event=>{
      if(event.target===modal||event.target.closest('[data-project-close]'))closeModal();
    });
    document.addEventListener('keydown',event=>{
      if(!modal.classList.contains('open'))return;
      if(event.key==='Escape'){closeModal();return}
      if(event.key==='Tab'){
        const focusable=[...dialog.querySelectorAll('button,a[href]')];
        const first=focusable[0],last=focusable[focusable.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
      }
    });
  }

  const carousel=document.querySelector('.tm');
  if(carousel){
    let startX=0;
    carousel.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX},{passive:true});
    carousel.addEventListener('touchend',event=>{
      const delta=event.changedTouches[0].clientX-startX;
      if(Math.abs(delta)<45)return;
      const dots=[...document.querySelectorAll('#dots button')];
      const current=Math.max(0,dots.findIndex(dot=>dot.classList.contains('on')));
      const next=(current+(delta<0?1:-1)+dots.length)%dots.length;
      if(dots[next])dots[next].click();
    },{passive:true});
  }
})();

/* ===== background that reacts to the cursor (redraws only while the cursor moves) ===== */
(()=>{
const cv=document.createElement('canvas');cv.id='react-bg';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const phone=matchMedia('(max-width:1000px),(pointer:coarse) and (max-height:500px)');
const c=cv.getContext('2d'),base=document.createElement('canvas'),bc=base.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,GAP=40,REACH=190;
let W,H,x=-999,y=-999,tx=-999,ty=-999,running=false;
function draw(){
 if(phone.matches||document.body.classList.contains('menu-open')){running=false;return}
 x=tx;y=ty;
 c.clearRect(0,0,W,H);c.drawImage(base,0,0);
 const glow=c.createRadialGradient(x,y,0,x,y,340);
 glow.addColorStop(0,'rgba(56,150,255,.30)');glow.addColorStop(.5,'rgba(120,80,240,.12)');glow.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=glow;c.fillRect(x-340,y-340,680,680);
 const ix0=Math.max(0,Math.ceil((x-REACH-GAP/2)/GAP)),ix1=Math.min(Math.floor((W-GAP/2)/GAP),Math.floor((x+REACH-GAP/2)/GAP));
 const iy0=Math.max(0,Math.ceil((y-REACH-GAP/2)/GAP)),iy1=Math.min(Math.floor((H-GAP/2)/GAP),Math.floor((y+REACH-GAP/2)/GAP));
 for(let ix=ix0;ix<=ix1;ix++)for(let iy=iy0;iy<=iy1;iy++){
  const gx=GAP/2+ix*GAP,gy=GAP/2+iy*GAP;
  const dx=x-gx,dy=y-gy,d=Math.hypot(dx,dy),n=d<REACH?1-d/REACH:0;
  if(!n)continue;
  const px=gx+dx*n*.28,py=gy+dy*n*.28,s=1.6+n*3;
  c.fillStyle=n>.55?'#F2B134':n?'#5FE0FF':'#7F9BD0';c.globalAlpha=.2+n*.75;
  c.fillRect(px-s/2,py-s/2,s,s);
  if(n>.2){c.globalAlpha=n*.3;c.strokeStyle='#5FE0FF';c.beginPath();c.moveTo(px,py);c.lineTo(x,y);c.stroke()}
 }
 c.globalAlpha=1;
 running=Math.abs(tx-x)+Math.abs(ty-y)>.5;
 if(running)requestAnimationFrame(draw);
}
const wake=()=>{if(!running&&!phone.matches&&!document.body.classList.contains('menu-open')){running=true;requestAnimationFrame(draw)}};
const size=()=>{
 W=cv.width=innerWidth;H=cv.height=innerHeight;base.width=W;base.height=H;
 bc.clearRect(0,0,W,H);bc.fillStyle='#7F9BD0';bc.globalAlpha=.2;
 for(let gx=GAP/2;gx<W;gx+=GAP)for(let gy=GAP/2;gy<H;gy+=GAP)bc.fillRect(gx-.8,gy-.8,1.6,1.6);
 bc.globalAlpha=1;wake()
};
size();addEventListener('resize',size);
if(still)return;
const move=e=>{tx=e.clientX;ty=e.clientY;if(x<-900){x=tx;y=ty}wake()};
addEventListener('pointermove',move,{passive:true});addEventListener('pointerdown',move,{passive:true});
})();
