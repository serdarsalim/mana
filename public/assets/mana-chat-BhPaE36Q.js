import{C as h,a as g,B as i}from"./about-content-D2VVeb6z.js";import{t as l}from"./tables-D2emgc0r.js";import{now as y}from"./db-DHWx8Fue.js";import{l as p,m as $}from"./been-to-DmWg_Sq7.js";import{S as C,D as j,a as m,b as o}from"./mana-app-CJmKQRy3.js";import"./profile-DMe2zCuK.js";import"./weekly-progress-9yFSwAQi.js";import"./index-DP6-srRu.js";import"./tailwind-element-DBDVXwX7.js";import"./mana-store-Cz5ELYiy.js";import"./public-api-CbJEwFdk.js";import"./models-DKxeIPSy.js";import"./query-C-S87uso.js";const d=(...e)=>`In his own words:

${e.filter(Boolean).map(t=>`> ${t}`).join(`
>
`)}`,n=e=>g.find(t=>t.name===e);function f(e){const a=(e.match(/\b(?:add|create|new)\s+(?:a\s+)?(?:task|to-?do)\s*:?\s*(?:to\s+)?(.+?)\s*[.!?]*$/i)??e.match(/\b(?:remind me to|i need to)\s+(.+?)\s*[.!?]*$/i))?.[1]?.replace(/\s+(?:to|for)\s+(?:this|the)\s+week$/i,"").trim();return a&&a.length<=80?a:null}const b=e=>e.charAt(0).toUpperCase()+e.slice(1);function v(){const e=p(),t=l.goals.where(r=>r.status==="active"),a=l.commitments.where(r=>r.week===e).sort((r,k)=>r.sort_order-k.sort_order),s=a.filter(r=>!r.done),c=a.length-s.length,w=t.map(r=>`- **${r.title}**`).join(`
`),u=s.slice(0,3).map(r=>r.title).join("; ");return{text:`Serdar's goals right now:

${w}

This week ${c} of ${a.length} tasks are done.${u?` Still open: ${u}.`:""} Open **Goals** to tick one off.

${o("Add a task: call the bank","What's he building?")}`}}function x(e){const t=p(),a=l.commitments.where(s=>s.week===t).reduce((s,c)=>Math.max(s,c.sort_order),-1);return l.commitments.insert({week:t,title:b(e),goal_id:null,key_result_id:null,done:0,created_at:y(),completed_at:null,sort_order:a+1,owner:"you",recurring:0,series_id:null,hidden:0}),{text:`Added "${b(e)}" to this week. You'll find it in **Goals**, under No goal.

${o("What are my goals this week?","What is Mana?")}`,ops:{action:"refresh",week:t}}}function W(){const e=$().filter(a=>a.visited),t=e.filter(a=>a.lived).length;return{text:`Serdar has been to ${e.length} countries and lived in ${t} of them. Open **Been to** for the map and what he thinks of each one.

${o("Where does he live?","Who's Serdar?")}`}}const S=[{id:"get-mana",match:/\b(get|use|buy|try|install|sign ?up|download|have|subscribe)\b.*\bmana\b|\bmana\b.*\b(available|price|cost|launch\w*|for me|my own)\b|\bmy own (mana|assistant)\b|\bwaitlist\b/i,reply:()=>({text:`Not yet, Serdar hasn't launched it. Leave your email under **Let's connect** on the About Serdar page and he'll tell you when it's ready.

${o("What is Mana?","How do I reach him?")}`})},{id:"task-add",match:/\b(add|create|new)\s+(a\s+)?(task|to-?do)\b|\bremind me to\b/i,reply:e=>{const t=f(e);return t?x(t):null}},{id:"goals",match:/\b(goals?|this week|tasks?|to-?dos?|working on|priorit\w*)\b/i,reply:()=>v()},{id:"steaksauce",match:/\bsteak ?sauce\b|social (media|network)/i,reply:()=>{const e=n("steaksauce");return{text:`steaksauce is Serdar's social media experiment. ${e.description}

[Visit steaksauce](${e.url})

${o("What's Autotakt?","What is Mana?")}`}}},{id:"autotakt",match:/\bauto ?takt\b|\bcrm\b|voice agents?|\bclients?\b|\bcustomers?\b/i,reply:()=>{const e=n("Autotakt");return{text:`${e.subtitle} ${e.description} Serdar built it solo, and it has handled more than 20,000 calls and messages so far.

[Visit Autotakt](${e.url})

${o("How do I reach him?","What is steaksauce?")}`}}},{id:"mana",match:/\bmana\b|what (is|are) (this|you)|who are you|are you (an? )?(ai|bot|real|human)|\bscripted\b/i,reply:()=>({text:`I'm Mana, Serdar's AI cockpit. ${n("Mana").description}

What you're looking at is the public copy of his workspace. The tools work by hand here, and your changes stay in this browser.

${o("Can I get Mana?","What are my goals this week?","Who's Serdar?")}`})},{id:"building",match:/\b(build\w*|projects?|making|products?|side ?projects?)\b/i,reply:()=>({text:`Three things right now:

- **Autotakt**: ${n("Autotakt").subtitle.toLowerCase()}
- **steaksauce**: ${n("steaksauce").subtitle.toLowerCase()}
- **Mana**: me. ${n("Mana").subtitle}

${o("What's Autotakt?","What is steaksauce?","What is Mana?")}`})},{id:"work",match:/\b(work|job|career|twitter|experience|automation|engineer\w*|cv|resume|hire|consult\w*)\b/i,reply:()=>({text:`${d(i.paragraphs[0],i.paragraphs[2])}

${o("What's he building?","How do I reach him?")}`})},{id:"travel",match:/\b(travel\w*|countr(y|ies)|been|visited|trips?)\b/i,reply:()=>W()},{id:"where",match:/\bwhere\b.*\b(live|based|from|is he)\b|\bmalaysia\b|\bputrajaya\b|\baustria\b|\bt(ü|u)rkiye\b|\bturkey\b/i,reply:()=>({text:`He's Turkish, grew up in Austria, spent almost a decade in Ireland with Twitter, and lives in Putrajaya, Malaysia now. ${h.lead}

${o("How do I reach him?","Where has he been?")}`})},{id:"faith",match:/\b(muslim|islam\w*|faith|religio\w*|god|allah|quran|qur'an|pray\w*)\b/i,reply:()=>({text:`${d(i.paragraphs[3])}

There's a **Quran** reader in the tools where he keeps notes on the ayahs he's reading.

${o("Who's Serdar?","What are his values?")}`})},{id:"values",match:/\bvalues?\b|\bbelieve\b|\bprinciples?\b/i,reply:()=>({text:`A few he lives by: build things that create real connection, not exploit it. Don't just make it work, make it beautiful. Seek knowledge from the cradle to the grave. Family comes first. Own less, live more.

The About Serdar page has the rest, with pictures.

${o("Who's Serdar?","How do I reach him?")}`})},{id:"contact",match:/\b(contact|reach|email|e-mail|message|talk to|meet|connect|linkedin|github|call him)\b/i,reply:()=>({text:`${h.body} The form is under **Let's connect** on the About Serdar page. You can also find him on [LinkedIn](${h.links[1].url}) and [GitHub](${h.links[0].url}).

${h.lead}

${o("What's he building?","Can I get Mana?")}`})},{id:"who",match:/\bwho\b|\bserdar\b|\babout (him|you)\b|\bbio\b|tell me about/i,reply:()=>({text:`${d(i.paragraphs[2],`${i.paragraphs[0]} ${i.paragraphs[1]}`)}

${o("What's he building?","Where does he live?","How do I reach him?")}`})},{id:"hello",match:/^(hi|hey|hello|yo|hiya|salam|selam|merhaba|assalamu?\s*alaikum|good (morning|afternoon|evening))\b/i,reply:()=>({text:`Hello! Ask me about Serdar, or try one of the tools from here.

${m}`})},{id:"thanks",match:/\b(thanks?|thank you|cheers|great|nice|cool|awesome)\b/i,reply:()=>({text:`You're welcome. Anything else?

${m}`})}];function R(e){const t=e.trim();for(const a of S){if(!a.match.test(t))continue;const s=a.reply(t);if(s)return s}return{text:`I'm on a script here, so I only understand a few things. These work:

${m}`}}export{j as DEMO_GREETING,C as SUGGESTED,R as demoChatReply};
