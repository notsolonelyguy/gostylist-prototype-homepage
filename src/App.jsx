import { useState, useEffect, useCallback } from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const EVENTS = [
  { id:"wedding",emoji:"💍",label:"Wedding",sub:"Shaadi season ready",color:"#E8D5B7"},
  { id:"mehendi",emoji:"🌿",label:"Mehendi / Haldi",sub:"Celebrate in colour",color:"#C5E1A5"},
  { id:"sangeet",emoji:"💃",label:"Sangeet Night",sub:"Dance-floor glam",color:"#F8BBD0"},
  { id:"office",emoji:"💼",label:"Office Event",sub:"Power dressing",color:"#B3D4FC"},
  { id:"date",emoji:"🕯️",label:"Date Night",sub:"Effortlessly stunning",color:"#F3E5F5"},
  { id:"brunch",emoji:"☀️",label:"Brunch / Café",sub:"Casual chic",color:"#FFF9C4"},
  { id:"puja",emoji:"🪔",label:"Puja / Festival",sub:"Traditional elegance",color:"#FFE0B2"},
  { id:"party",emoji:"🎉",label:"House Party",sub:"Fun & relaxed",color:"#D1C4E9"},
  { id:"travel",emoji:"✈️",label:"Travel / Vacation",sub:"Comfort meets style",color:"#B2EBF2"},
  { id:"custom",emoji:"✨",label:"Something Else",sub:"Tell Maya about it",color:"#F0F0F0"},
];
const VIBES = [
  { id:"minimal",label:"Minimal & Clean",icon:"◻️"},
  { id:"bold",label:"Bold & Statement",icon:"🔥"},
  { id:"traditional",label:"Traditional / Ethnic",icon:"🪷"},
  { id:"western",label:"Western / Contemporary",icon:"⚡"},
  { id:"fusion",label:"Indo-Western Fusion",icon:"🌀"},
  { id:"glamorous",label:"Glamorous & Extra",icon:"💎"},
];
const DRESS_LEVELS = [
  { id:0,label:"Keep it easy",emoji:"😌"},
  { id:1,label:"Polished casual",emoji:"🙂"},
  { id:2,label:"Well put-together",emoji:"✨"},
  { id:3,label:"Dressed up",emoji:"💫"},
  { id:4,label:"Go all out",emoji:"🔥"},
];
const WARDROBE_ITEMS = [
  { id:"w1",name:"Red Silk Saree",type:"Saree",color:"#C62828",img:"🥻"},
  { id:"w2",name:"Black Kurti",type:"Kurti",color:"#212121",img:"👘"},
  { id:"w3",name:"Gold Jhumkas",type:"Jewellery",color:"#F9A825",img:"✨"},
  { id:"w4",name:"Beige Palazzo",type:"Bottoms",color:"#D7CCC8",img:"👖"},
  { id:"w5",name:"Navy Blazer",type:"Outerwear",color:"#1A237E",img:"🧥"},
  { id:"w6",name:"White Heels",type:"Footwear",color:"#FAFAFA",img:"👠"},
  { id:"w7",name:"Emerald Dupatta",type:"Dupatta",color:"#2E7D32",img:"🧣"},
  { id:"w8",name:"Pink Anarkali",type:"Dress",color:"#E91E63",img:"👗"},
];
const STYLE_TIPS = [
  {category:"BODY SHAPE",icon:"✂️",title:"Shape Secrets",body:"A-line skirts flow from the hip, creating a beautiful balanced line for your pear silhouette. Pair with fitted tops.",color:"#EEF2FF",accent:"#0047E5"},
  {category:"COLOUR THEORY",icon:"🎨",title:"Your Warm Palette",body:"Earthy tones like terracotta, olive, and mustard light up warm undertones beautifully. Try a rust dupatta next!",color:"#FFF8E1",accent:"#E65100"},
  {category:"STYLING HACK",icon:"💡",title:"The Rule of Thirds",body:"Break your outfit at ⅓ and ⅔ for a naturally flattering proportion. A cropped jacket over a long kurta nails this.",color:"#F3E5F5",accent:"#7B1FA2"},
  {category:"FABRIC CARE",icon:"🧵",title:"Silk Savvy",body:"Store silk sarees wrapped in muslin, not plastic. Muslin lets the fabric breathe and prevents yellowing over time.",color:"#E8F5E9",accent:"#2E7D32"},
  {category:"ACCESSORY TIP",icon:"✨",title:"Statement Math",body:"One statement piece per zone — neckline OR ears OR wrists. Wearing all three competes. Let one piece shine.",color:"#FFF3E0",accent:"#F57C00"},
];
const INDIAN_FACTS = [
  {emoji:"🇮🇳",title:"The Saree's 5,000-Year Run",body:"The saree is one of the oldest draped garments in human history, with roots in the Indus Valley Civilization. Over 80 ways to drape one.",source:"Ancient Textiles of India"},
  {emoji:"🪷",title:"Bandhani = 5,000 Tiny Knots",body:"A single bandhani dupatta can have up to 5,000 hand-tied knots. Artisans in Kutch tie them without any markings.",source:"Gujarat Craft Heritage"},
  {emoji:"🧶",title:"Khadi Started a Revolution",body:"Khadi wasn't just fabric — it was a political statement. Gandhi's charkha movement made hand-spun cloth a symbol of self-reliance.",source:"Indian Independence Movement"},
  {emoji:"💛",title:"Why Brides Wear Red",body:"Red symbolises prosperity, fertility, and saubhagya. In South India, brides often choose gold and white — each region has its own colour of love.",source:"Cultural Traditions"},
  {emoji:"🌺",title:"Banarasi Takes 6 Months",body:"A single handwoven Banarasi saree can take 3–6 months to complete. The zari work uses real silver threads coated in gold.",source:"Varanasi Weaving Heritage"},
  {emoji:"👑",title:"Lucknawi Chikankari is 400+ Years Old",body:"Chikankari from Lucknow dates back to the Mughal era. Noor Jahan herself is said to have popularised the delicate white-on-white needlework.",source:"Mughal Craft Traditions"},
  {emoji:"🎭",title:"Kanjeevaram = Temple Architecture",body:"Kanjeevaram borders are inspired by temple gopurams and chariot designs. Weavers translate stone carvings into silk for centuries.",source:"Tamil Nadu Silk Heritage"},
  {emoji:"🌿",title:"Ajrakh: Printing Under Stars",body:"Traditional Ajrakh block printing requires washing fabric in river water under moonlight. Each print goes through 16 stages over 2 weeks.",source:"Kutch Block Printing"},
];
const GLOBAL_FACTS = [
  {emoji:"👠",title:"High Heels Were for Men First",body:"High heels were designed for Persian cavalry in the 10th century. European aristocrats adopted them as a status symbol in the 1600s.",source:"Fashion History"},
  {emoji:"👗",title:"The LBD Was Scandalous",body:"When Coco Chanel introduced the little black dress in 1926, Vogue called it 'the Ford of fashion.' Before that, black was strictly for mourning.",source:"Vogue Archives, 1926"},
  {emoji:"🧵",title:"Denim Was Born in Genoa",body:"The word 'jeans' comes from Genoa, Italy — where sailors wore a durable twill called 'bleu de Gênes.' Levi Strauss later made it iconic.",source:"Textile Origins"},
  {emoji:"💜",title:"Purple Was Illegal to Wear",body:"In ancient Rome, Tyrian purple was so costly (made from sea snails) that only emperors could wear it. Wearing purple without rank was punishable.",source:"Roman Sumptuary Laws"},
  {emoji:"🇯🇵",title:"Kimono Sleeves Tell Your Status",body:"In Japan, furisode (long sleeves) are worn by unmarried women. Married women wear shorter tomesode. Sleeve length signals life stage.",source:"Japanese Textile Culture"},
  {emoji:"🪡",title:"A Birkin Bag Takes 18 Hours",body:"Each Birkin is hand-stitched by a single artisan using saddle stitching from horse saddlery. One bag takes 18–24 hours of work.",source:"Luxury Craft"},
  {emoji:"👔",title:"Buttons Were Once Jewellery",body:"Before the 13th century, buttons were purely decorative ornaments. Functional buttonholes weren't invented until medieval Germany.",source:"Costume History"},
  {emoji:"🌍",title:"Fashion = 3rd Largest Industry",body:"The global fashion industry is worth over $1.7 trillion — the third largest manufacturing sector after automotive and technology.",source:"McKinsey State of Fashion"},
];

function shuffleArr(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SHARED COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const StatusBar=()=>(
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 24px 8px",background:"#FFFDF8",zIndex:10}}>
    <span style={{fontSize:12,fontWeight:600}}>9:41</span>
    <div style={{width:16,height:10,border:"1.5px solid #000",borderRadius:2,position:"relative"}}>
      <div style={{position:"absolute",right:1,top:1,bottom:1,left:3,background:"#000",borderRadius:1}}/>
    </div>
  </div>
);

const BackBtn=({onClick})=>(
  <button onClick={onClick} style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",alignItems:"center"}}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
  </button>
);

const PrimaryBtn=({children,onClick,disabled,style:s})=>(
  <button onClick={onClick} disabled={disabled} style={{
    fontFamily:"'DM Sans',sans-serif",fontSize:15,fontWeight:600,color:"#fff",
    background:"#0047E5",border:"none",borderRadius:14,padding:"14px 28px",
    cursor:disabled?"not-allowed":"pointer",transition:"all 0.2s ease",
    boxShadow:"0 4px 16px rgba(0,71,229,0.3)",width:"100%",
    opacity:disabled?0.4:1,...s
  }}>{children}</button>
);

const BottomNav=({active,onNavigate})=>{
  const tabs=[
    {id:"home",icon:"◎",label:"Home"},
    {id:"wardrobe",icon:"◆",label:"Wardrobe"},
    {id:"maya",icon:"💬",label:"Maya"},
    {id:"saved",icon:"♡",label:"Saved"},
    {id:"me",icon:"●",label:"Me"},
  ];
  return(
    <div style={{display:"flex",justifyContent:"space-around",alignItems:"center",padding:"8px 0 20px",borderTop:"1px solid #F0F0F0",background:"#FFFDF8",flexShrink:0}}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>onNavigate(t.id)} style={{
          display:"flex",flexDirection:"column",alignItems:"center",gap:3,
          cursor:"pointer",opacity:active===t.id?1:0.4,background:"none",border:"none",padding:"4px 12px",
        }}>
          <span style={{fontSize:18}}>{t.icon}</span>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:active===t.id?700:400,color:active===t.id?"#0047E5":"#888"}}>{t.label}</span>
        </button>
      ))}
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOME SCREEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const HomeScreen=({onNavigate,onStyleEvent,onSmartWait})=>{
  const [greeting]=useState(()=>{
    const h=new Date().getHours();
    return h<12?"Good morning":"Good evening";
  });
  return(
    <div style={{flex:1,overflowY:"auto",background:"#FFFDF8"}}>
      {/* Header */}
      <div style={{padding:"4px 20px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#888",margin:0}}>{greeting} ✨</p>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:700,color:"#1A1A1A",margin:"2px 0 0"}}>Priya</h1>
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <div style={{position:"relative"}}>
              <span style={{fontSize:20}}>🔔</span>
              <div style={{position:"absolute",top:-2,right:-2,width:8,height:8,borderRadius:"50%",background:"#E53935",border:"2px solid #FFFDF8"}}/>
            </div>
            <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#0047E5,#3370FF)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:700,color:"#fff"}}>P</span>
            </div>
          </div>
        </div>

        {/* Streak card */}
        <div style={{background:"linear-gradient(135deg,#0047E5 0%,#3370FF 100%)",borderRadius:18,padding:"16px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",boxShadow:"0 6px 24px rgba(0,71,229,0.2)"}}>
          <div>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"rgba(255,255,255,0.7)",margin:0}}>Style streak</p>
            <p style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:700,color:"#fff",margin:"2px 0 0"}}>7 days 🔥</p>
          </div>
          <div style={{textAlign:"right"}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"rgba(255,255,255,0.6)",margin:0}}>Maya knows you better</p>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#FFF9A6",fontWeight:600,margin:"2px 0 0"}}>Keep it going →</p>
          </div>
        </div>
      </div>

      {/* Today's outfit */}
      <div style={{padding:"0 20px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:16,fontWeight:700,color:"#1A1A1A",margin:0}}>Today's Look</h2>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#0047E5",fontWeight:600,cursor:"pointer"}}>See alternatives →</span>
        </div>
        <div style={{background:"#fff",borderRadius:20,overflow:"hidden",border:"1.5px solid #EBEBEB",boxShadow:"0 2px 12px rgba(0,0,0,0.04)"}}>
          <div style={{background:"linear-gradient(180deg,#F8F0E8,#F0E8E0)",height:200,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
            <span style={{fontSize:80}}>👚</span>
            <div style={{position:"absolute",bottom:12,right:12,display:"flex",gap:6}}>
              <button style={{background:"#fff",border:"none",borderRadius:10,padding:"8px 14px",fontSize:12,fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,0.08)"}}>Try On</button>
              <button style={{background:"#0047E5",color:"#fff",border:"none",borderRadius:10,padding:"8px 14px",fontSize:12,fontWeight:600,fontFamily:"'DM Sans',sans-serif",cursor:"pointer",boxShadow:"0 2px 8px rgba(0,71,229,0.2)"}}>♡ Save</button>
            </div>
          </div>
          <div style={{padding:"14px 16px"}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,color:"#1A1A1A",margin:0}}>Casual Friday Power Play</p>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#888",margin:"4px 0 0"}}>Black kurti + Beige palazzo + Gold jhumkas — effortless and work-appropriate</p>
            <div style={{display:"flex",gap:6,marginTop:10}}>
              {["From your wardrobe","Office ready","28°C today"].map(t=>(
                <span key={t} style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:500,background:"#F0F4FF",color:"#0047E5",padding:"3px 8px",borderRadius:6}}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions grid */}
      <div style={{padding:"0 20px 16px"}}>
        <h2 style={{fontFamily:"'DM Sans',sans-serif",fontSize:16,fontWeight:700,color:"#1A1A1A",margin:"0 0 10px"}}>Quick Actions</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {emoji:"👗",label:"Style an Event",sub:"Occasion looks",action:onStyleEvent,bg:"linear-gradient(135deg,#FFF3E0,#FFE0B2)"},
            {emoji:"📸",label:"Add to Wardrobe",sub:"Grow your closet",action:onSmartWait,bg:"linear-gradient(135deg,#E8F5E9,#C8E6C9)"},
            {emoji:"🎨",label:"Mood Boards",sub:"Plan your looks",action:null,bg:"linear-gradient(135deg,#F3E5F5,#E1BEE7)"},
            {emoji:"💬",label:"Ask Maya",sub:"Chat about style",action:()=>onNavigate("maya"),bg:"linear-gradient(135deg,#E3F2FD,#BBDEFB)"},
          ].map(a=>(
            <button key={a.label} onClick={a.action} style={{
              background:a.bg,border:"none",borderRadius:16,padding:"18px 14px",cursor:"pointer",
              textAlign:"left",display:"flex",flexDirection:"column",gap:4,transition:"all 0.2s ease",
            }}>
              <span style={{fontSize:26}}>{a.emoji}</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#1A1A1A"}}>{a.label}</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#777"}}>{a.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wardrobe nudge */}
      <div style={{padding:"0 20px 16px"}}>
        <div style={{background:"linear-gradient(135deg,#FFF9A622,#FFF5E6)",borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:12,border:"1px solid #FFF0C8"}}>
          <div style={{width:44,height:44,borderRadius:12,background:"#FFF9A6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👛</div>
          <div style={{flex:1}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#1A1A1A",margin:0}}>8 items in wardrobe</p>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#888",margin:"2px 0 0"}}>Add 2 more to unlock new outfit combos</p>
          </div>
          <div style={{background:"#0047E5",borderRadius:8,padding:"6px 10px"}}>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,fontWeight:600,color:"#fff"}}>+ Add</span>
          </div>
        </div>
      </div>

      {/* Style personality teaser */}
      <div style={{padding:"0 20px 20px"}}>
        <div style={{background:"#fff",borderRadius:18,padding:"16px",border:"1.5px solid #EBEBEB"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <span style={{fontSize:22}}>🦋</span>
            <div>
              <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:700,color:"#1A1A1A",margin:0}}>Your Style Personality</p>
              <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#888",margin:"2px 0 0"}}>Based on your choices so far</p>
            </div>
          </div>
          <div style={{background:"linear-gradient(90deg,#0047E5 65%,#E0E0E0 65%)",height:6,borderRadius:3,marginBottom:8}}/>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#666",margin:0}}>
            <strong style={{color:"#0047E5"}}>Elegant Minimalist</strong> — 65% defined. Keep exploring to refine your profile.
          </p>
        </div>
      </div>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STYLE AN EVENT (4 screens)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const StyleAnEvent=({onBack})=>{
  const [step,setStep]=useState(0);
  const [ev,setEv]=useState(null);
  const [vibes,setVibes]=useState([]);
  const [dressLvl,setDressLvl]=useState(2);
  const [date,setDate]=useState("");
  const [note,setNote]=useState("");
  const [pinned,setPinned]=useState([]);
  const [confirm,setConfirm]=useState(false);

  const toggleVibe=id=>setVibes(p=>p.includes(id)?p.filter(v=>v!==id):p.length<2?[...p,id]:p);
  const togglePin=id=>setPinned(p=>p.includes(id)?p.filter(w=>w!==id):[...p,id]);
  const evData=EVENTS.find(e=>e.id===ev);
  const lvl=DRESS_LEVELS[dressLvl];

  // Screen 0: Hero
  if(step===0) return(
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"linear-gradient(180deg,#FFFDF8,#FFF9F0,#FFF5E6)",overflow:"hidden"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 20px 0"}}>
        <BackBtn onClick={onBack}/>
        <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#0047E5",letterSpacing:1.5,textTransform:"uppercase"}}>GoStylist</span>
        <div style={{width:20}}/>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",padding:"0 28px",textAlign:"center"}}>
        <div style={{width:110,height:110,borderRadius:"50%",background:"linear-gradient(135deg,#0047E5,#3370FF)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:28,boxShadow:"0 12px 40px rgba(0,71,229,0.25)",animation:"pulse 3s ease-in-out infinite"}}>
          <span style={{fontSize:44}}>👗</span>
        </div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:700,color:"#1A1A1A",lineHeight:1.2,margin:"0 0 10px"}}>Style an Event</h1>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,color:"#666",lineHeight:1.6,margin:"0 0 6px",maxWidth:250}}>Let Maya curate the perfect look from <strong>your wardrobe</strong>.</p>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#999",margin:"0 0 36px"}}>Takes about 2 minutes ✨</p>
        <PrimaryBtn onClick={()=>setStep(1)} style={{maxWidth:280,padding:"16px 32px",fontSize:16}}>Let's Get Started</PrimaryBtn>
        <button style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#0047E5",marginTop:14,textDecoration:"underline",textUnderlineOffset:3}}>Or chat with Maya directly →</button>
      </div>
      <div style={{padding:"16px 20px 12px",textAlign:"center",borderTop:"1px solid rgba(0,0,0,0.04)"}}>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#AAA",margin:0}}>🔒 Your preferences stay private · AI-powered by Maya</p>
      </div>
    </div>
  );

  // Screen 1: Pick occasion
  if(step===1) return(
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"#FFFDF8",overflow:"hidden"}}>
      <div style={{padding:"8px 20px 0",display:"flex",alignItems:"center",gap:16}}>
        <BackBtn onClick={()=>setStep(0)}/>
        <div>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#0047E5",fontWeight:600,letterSpacing:1.2,textTransform:"uppercase",margin:0}}>Step 1 of 2</p>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#1A1A1A",margin:"4px 0 0"}}>What's the occasion?</h2>
        </div>
      </div>
      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#888",padding:"6px 20px 0",margin:0}}>Pick one — Maya will style around it</p>
      <div style={{flex:1,overflowY:"auto",padding:"14px 20px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,alignContent:"start"}}>
        {EVENTS.map((e,i)=>{
          const sel=ev===e.id;
          return(
            <button key={e.id} onClick={()=>setEv(e.id)} style={{
              background:sel?"#0047E5":e.color+"88",border:sel?"2px solid #0047E5":"2px solid transparent",
              borderRadius:16,padding:"16px 12px",cursor:"pointer",textAlign:"left",
              transition:"all 0.2s ease",transform:sel?"scale(1.03)":"scale(1)",
              boxShadow:sel?"0 4px 20px rgba(0,71,229,0.2)":"none",
              display:"flex",flexDirection:"column",gap:3,minHeight:85,
              animation:`fadeSlide 0.3s ease ${i*0.03}s both`,
            }}>
              <span style={{fontSize:22}}>{e.emoji}</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:sel?"#fff":"#1A1A1A"}}>{e.label}</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:sel?"rgba(255,255,255,0.8)":"#777"}}>{e.sub}</span>
            </button>
          );
        })}
      </div>
      <div style={{padding:"10px 20px 16px",borderTop:"1px solid rgba(0,0,0,0.04)",background:"#FFFDF8"}}>
        <PrimaryBtn onClick={()=>ev&&setStep(2)} disabled={!ev}>Continue →</PrimaryBtn>
      </div>
    </div>
  );

  // Screen 2: Details
  if(step===2&&!confirm) return(
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"#FFFDF8",overflow:"hidden"}}>
      <div style={{padding:"8px 20px 0",display:"flex",alignItems:"center",gap:14}}>
        <BackBtn onClick={()=>setStep(1)}/>
        <div style={{flex:1}}>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#0047E5",fontWeight:600,letterSpacing:1.2,textTransform:"uppercase",margin:0}}>Step 2 of 2</p>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:700,color:"#1A1A1A",margin:"4px 0 0"}}>Tell Maya more</h2>
        </div>
        {evData&&<div style={{background:evData.color+"AA",borderRadius:10,padding:"5px 10px",display:"flex",alignItems:"center",gap:5}}>
          <span style={{fontSize:14}}>{evData.emoji}</span>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:600,color:"#1A1A1A"}}>{evData.label}</span>
        </div>}
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"16px 20px 0"}}>
        {/* Date */}
        <div style={{marginBottom:24}}>
          <label style={S.label}>📅 When is it?</label>
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} style={S.dateInput}/>
          <p style={S.hint}>Optional — helps Maya think about season</p>
        </div>
        {/* Vibes */}
        <div style={{marginBottom:24}}>
          <label style={S.label}>🎨 What's your vibe?</label>
          <p style={S.hint}>Pick up to 2</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:8}}>
            {VIBES.map(v=>{
              const a=vibes.includes(v.id);
              return(<button key={v.id} onClick={()=>toggleVibe(v.id)} style={{
                background:a?"#0047E5":"#fff",border:a?"1.5px solid #0047E5":"1.5px solid #E0E0E0",
                borderRadius:100,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:5,
                transition:"all 0.2s ease",transform:a?"scale(1.05)":"scale(1)",
              }}>
                <span style={{fontSize:13}}>{v.icon}</span>
                <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:500,color:a?"#fff":"#333"}}>{v.label}</span>
              </button>);
            })}
          </div>
        </div>
        {/* Dress level */}
        <div style={{marginBottom:24}}>
          <label style={S.label}>💫 How dressed up?</label>
          <div style={{background:"#fff",border:"1.5px solid #EBEBEB",borderRadius:18,padding:"18px 16px 14px",marginTop:8}}>
            <div style={{textAlign:"center",marginBottom:14}}>
              <span style={{fontSize:28,display:"block",marginBottom:2}}>{lvl.emoji}</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:600,color:"#0047E5"}}>{lvl.label}</span>
            </div>
            <div style={{position:"relative",height:32,display:"flex",alignItems:"center"}}>
              <div style={{position:"absolute",left:0,right:0,height:5,borderRadius:3,background:"#F0F0F0"}}/>
              <div style={{position:"absolute",left:0,width:`${(dressLvl/4)*100}%`,height:5,borderRadius:3,background:"linear-gradient(90deg,#B3D4FC,#0047E5)",transition:"width 0.2s ease"}}/>
              {DRESS_LEVELS.map(d=>{
                const pos=(d.id/4)*100;const act=d.id===dressLvl;
                return(<button key={d.id} onClick={()=>setDressLvl(d.id)} style={{
                  position:"absolute",left:`${pos}%`,transform:"translateX(-50%)",
                  width:act?22:12,height:act?22:12,borderRadius:"50%",
                  background:act?"#0047E5":d.id<=dressLvl?"#0047E5":"#D0D0D0",
                  border:act?"3px solid #fff":"none",boxShadow:act?"0 2px 10px rgba(0,71,229,0.35)":"none",
                  cursor:"pointer",transition:"all 0.2s ease",zIndex:act?2:1,padding:0,
                }}/>);
              })}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#AAA"}}>Chill</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#AAA"}}>All out</span>
            </div>
          </div>
        </div>
        {/* Wardrobe pins */}
        <div style={{marginBottom:24}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <label style={S.label}>👛 Must-include pieces</label>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#999"}}>{pinned.length>0?`${pinned.length} selected`:"Optional"}</span>
          </div>
          <p style={S.hint}>Tap pieces you want in this look</p>
          <div style={{display:"flex",gap:8,overflowX:"auto",marginTop:10,paddingBottom:4,scrollbarWidth:"none"}}>
            {WARDROBE_ITEMS.map(item=>{
              const a=pinned.includes(item.id);
              return(<button key={item.id} onClick={()=>togglePin(item.id)} style={{
                minWidth:74,background:a?"#0047E5":"#fff",border:a?"2px solid #0047E5":"2px solid #EBEBEB",
                borderRadius:14,padding:"10px 6px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:5,
                transition:"all 0.2s ease",flexShrink:0,position:"relative",
              }}>
                <div style={{width:40,height:40,borderRadius:10,background:a?"rgba(255,255,255,0.15)":item.color+"22",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:`2px solid ${a?"rgba(255,255,255,0.3)":item.color+"44"}`}}>{item.img}</div>
                <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:9,fontWeight:600,color:a?"#fff":"#1A1A1A",textAlign:"center",lineHeight:1.2,maxWidth:66,overflow:"hidden",textOverflow:"ellipsis",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{item.name}</span>
              </button>);
            })}
          </div>
        </div>
        {/* Note */}
        <div style={{marginBottom:24}}>
          <label style={S.label}>💬 Anything else?</label>
          <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder={'e.g. "Outdoor mehendi, need flowy"'} style={S.textarea} rows={2}/>
        </div>
        <div style={{height:8}}/>
      </div>
      <div style={{padding:"10px 20px 16px",borderTop:"1px solid rgba(0,0,0,0.04)",background:"#FFFDF8"}}>
        <PrimaryBtn onClick={()=>setConfirm(true)} disabled={vibes.length===0}>✨ Style my look</PrimaryBtn>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#AAA",textAlign:"center",margin:"6px 0 0"}}>Maya creates 3–5 outfit options from your wardrobe</p>
      </div>
    </div>
  );

  // Screen 3: Confirm / Loading
  if(confirm) return(
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"linear-gradient(180deg,#FFFDF8,#F8F4FF)",justifyContent:"center",alignItems:"center",padding:"40px 24px",textAlign:"center",overflow:"hidden"}}>
      <div style={{display:"flex",gap:8,marginBottom:28}}>
        {[0,1,2].map(i=>(<div key={i} style={{width:12,height:12,borderRadius:"50%",background:"#0047E5",animation:`bounce 1.4s ease-in-out ${i*0.16}s infinite`}}/>))}
      </div>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"#1A1A1A",margin:"0 0 8px"}}>Maya is styling your look...</h2>
      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#777",lineHeight:1.6,margin:"0 0 28px",maxWidth:270}}>
        Curating {evData?.label?.toLowerCase()} outfits{vibes.length>0&&` with a ${VIBES.find(v=>v.id===vibes[0])?.label?.toLowerCase()} feel`}
      </p>
      <div style={{background:"#fff",borderRadius:20,padding:"18px",width:"100%",boxShadow:"0 4px 24px rgba(0,0,0,0.06)",textAlign:"left"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <span style={{fontSize:26}}>{evData?.emoji}</span>
          <div>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:700,color:"#1A1A1A",margin:0}}>{evData?.label}</p>
            {date&&<p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#888",margin:"2px 0 0"}}>{new Date(date).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</p>}
          </div>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
          {vibes.map(v=>(<span key={v} style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:500,background:"#EEF2FF",color:"#0047E5",padding:"3px 8px",borderRadius:100}}>{VIBES.find(vb=>vb.id===v)?.label}</span>))}
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:500,background:"#FFF9E6",color:"#B8860B",padding:"3px 8px",borderRadius:100}}>{lvl.emoji} {lvl.label}</span>
        </div>
        {pinned.length>0&&(
          <div style={{borderTop:"1px solid #F0F0F0",paddingTop:10,marginTop:10}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#999",margin:"0 0 6px"}}>Must-include:</p>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {WARDROBE_ITEMS.filter(w=>pinned.includes(w.id)).map(item=>(
                <div key={item.id} style={{display:"flex",alignItems:"center",gap:5,background:"#F8F8F8",borderRadius:8,padding:"4px 8px"}}>
                  <span style={{fontSize:14}}>{item.img}</span>
                  <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,fontWeight:500,color:"#333"}}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <button onClick={()=>setConfirm(false)} style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#0047E5",marginTop:20,textDecoration:"underline",textUnderlineOffset:3}}>← Edit preferences</button>
    </div>
  );

  return null;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SMART WAIT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const SmartWaitScreen=({onBack})=>{
  const [progress,setProgress]=useState(0);
  const [cardIdx,setCardIdx]=useState(0);
  const [showQ,setShowQ]=useState(false);
  const [answered,setAnswered]=useState(false);
  const [selAns,setSelAns]=useState(null);

  const [pool]=useState(()=>{
    const si=shuffleArr(INDIAN_FACTS),sg=shuffleArr(GLOBAL_FACTS),st=shuffleArr(STYLE_TIPS);
    const p=[];const mx=Math.max(si.length,sg.length,st.length);
    for(let i=0;i<mx;i++){
      if(st[i])p.push({type:"tip",d:st[i]});
      if(si[i])p.push({type:"indian",d:si[i]});
      if(sg[i])p.push({type:"global",d:sg[i]});
    }
    return p;
  });

  useEffect(()=>{
    const iv=setInterval(()=>{
      setProgress(p=>{if(p>=100){clearInterval(iv);return 100;}
        return Math.min(p+(p<40?2.5:p<70?1.2:p<90?0.8:0.4),100);
      });
    },300);
    return()=>clearInterval(iv);
  },[]);

  useEffect(()=>{if(progress>=45&&!showQ&&!answered)setShowQ(true);},[progress,showQ,answered]);
  useEffect(()=>{const iv=setInterval(()=>setCardIdx(i=>(i+1)%pool.length),5500);return()=>clearInterval(iv);},[pool.length]);

  const card=pool[cardIdx];
  const pLabel=progress<30?"Detecting color & fabric...":progress<55?"Finding outfit matches...":progress<80?"Styling combinations...":progress<100?"Almost there...":"Done!";

  const handleAns=a=>{setSelAns(a);setTimeout(()=>{setShowQ(false);setAnswered(true);},700);};

  const renderTip=d=>(
    <div style={{background:d.color,borderRadius:18,padding:"18px",minHeight:170,display:"flex",flexDirection:"column",animation:"cardIn 0.4s ease both"}}>
      <span style={{fontSize:26,marginBottom:6}}>{d.icon}</span>
      <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:9,fontWeight:700,color:d.accent,letterSpacing:1.3,textTransform:"uppercase",marginBottom:4}}>{d.category}</span>
      <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:"#1A1A1A",margin:"0 0 6px",lineHeight:1.2}}>{d.title}</h3>
      <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#444",lineHeight:1.5,margin:0,flex:1}}>{d.body}</p>
      <div style={{marginTop:10,display:"flex",alignItems:"center",gap:5}}>
        <span style={{fontSize:9}}>💡</span>
        <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:9,color:"#999"}}>Personalised for your profile</span>
      </div>
    </div>
  );

  const renderFact=(d,type)=>{
    const ind=type==="indian";
    return(
      <div style={{background:ind?"linear-gradient(135deg,#FFF8E1,#FFF3E0)":"linear-gradient(135deg,#E8EAF6,#E3F2FD)",borderRadius:18,padding:"18px",minHeight:170,display:"flex",flexDirection:"column",animation:"cardIn 0.4s ease both",position:"relative",overflow:"hidden"}}>
        <span style={{position:"absolute",right:-8,top:-8,fontSize:72,opacity:0.05,transform:"rotate(15deg)"}}>{d.emoji}</span>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:8}}>
          <span style={{fontSize:22}}>{d.emoji}</span>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:9,fontWeight:700,color:ind?"#E65100":"#1565C0",letterSpacing:1.2,textTransform:"uppercase",background:ind?"#FFF3E0":"#E3F2FD",padding:"2px 7px",borderRadius:5}}>
            {ind?"🇮🇳 DID YOU KNOW?":"🌍 FASHION FACT"}
          </span>
        </div>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#1A1A1A",margin:"0 0 6px",lineHeight:1.25}}>{d.title}</h3>
        <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#444",lineHeight:1.5,margin:0,flex:1}}>{d.body}</p>
        <div style={{marginTop:10,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:9,color:"#AAA",fontStyle:"italic"}}>{d.source}</span>
          <button style={{background:"none",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontSize:10,color:ind?"#E65100":"#1565C0",fontWeight:600}}>Save ♡</button>
        </div>
      </div>
    );
  };

  return(
    <div style={{flex:1,display:"flex",flexDirection:"column",background:"#FFFDF8",overflow:"hidden"}}>
      {/* Progress header */}
      <div style={{padding:"10px 20px 14px",background:"linear-gradient(180deg,#FFFDF8,#FFF9F0)",borderBottom:"1px solid rgba(0,0,0,0.04)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
          <BackBtn onClick={onBack}/>
          <div style={{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg,#E53935,#C62828)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(229,57,53,0.25)"}}>
            <span style={{fontSize:22}}>👚</span>
          </div>
          <div style={{flex:1}}>
            <h3 style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:700,color:"#1A1A1A",margin:0}}>Analyzing your red kurta...</h3>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#888",margin:"2px 0 0"}}>{pLabel}</p>
          </div>
        </div>
        <div style={{height:5,borderRadius:3,background:"#EAEAEA",overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:3,background:"linear-gradient(90deg,#0047E5,#3370FF)",width:`${progress}%`,transition:"width 0.3s ease"}}/>
        </div>
      </div>

      {/* Maya intro */}
      <div style={{padding:"12px 20px 6px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#0047E5,#3370FF)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:"#fff",fontWeight:700,fontFamily:"'DM Sans',sans-serif"}}>M</div>
        <div>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#1A1A1A"}}>While I work on this...</span>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#999",margin:"1px 0 0"}}>Maya learns more about your style every day</p>
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1,overflowY:"auto",padding:"8px 20px"}}>
        <div style={{marginBottom:14}}>
          {card?.type==="tip"&&renderTip(card.d)}
          {card?.type==="indian"&&renderFact(card.d,"indian")}
          {card?.type==="global"&&renderFact(card.d,"global")}
          <div style={{display:"flex",justifyContent:"center",gap:5,marginTop:10}}>
            {pool.slice(Math.max(0,cardIdx-1),Math.min(pool.length,cardIdx+4)).map((_,i)=>{
              const ai=Math.max(0,cardIdx-1)+i;
              return(<div key={i} onClick={()=>setCardIdx(ai)} style={{width:ai===cardIdx?18:5,height:5,borderRadius:3,background:ai===cardIdx?"#0047E5":"#D0D0D0",transition:"all 0.3s ease",cursor:"pointer"}}/>);
            })}
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:14,marginTop:6}}>
            <button onClick={()=>setCardIdx(i=>(i-1+pool.length)%pool.length)} style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,fontWeight:600,color:"#0047E5",background:"none",border:"none",cursor:"pointer"}}>← Prev</button>
            <button onClick={()=>setCardIdx(i=>(i+1)%pool.length)} style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,fontWeight:600,color:"#0047E5",background:"none",border:"none",cursor:"pointer"}}>Next →</button>
          </div>
        </div>

        {/* Queue prompt */}
        <div style={{background:"#fff",borderRadius:16,padding:"14px",border:"1.5px solid #EBEBEB",marginBottom:14,textAlign:"center"}}>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#1A1A1A",margin:"0 0 3px"}}>📸 Got more items? Queue them up!</p>
          <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#888",margin:"0 0 10px"}}>I'll process them while you learn about your style</p>
          <button style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#0047E5",background:"#fff",border:"2px solid #0047E5",borderRadius:10,padding:"8px 20px",cursor:"pointer"}}>+ Add Another Item</button>
        </div>

        {/* Micro question */}
        {showQ&&(
          <div style={{background:"linear-gradient(135deg,#FFF9A6,#FFF3D0)",borderRadius:16,padding:"16px",marginBottom:14,border:"1px solid #FFE082",animation:"slideUp 0.4s ease both"}}>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:700,color:"#1A1A1A",margin:"0 0 3px",textAlign:"center"}}>Quick Question from Maya 🤔</p>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#555",margin:"0 0 12px",textAlign:"center"}}>How do you usually style this type of piece?</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,justifyContent:"center"}}>
              {["Casual Daily","Work Formal","Evening Out","Festival Wear"].map(a=>(
                <button key={a} onClick={()=>handleAns(a)} style={{
                  fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:500,
                  color:selAns===a?"#fff":"#333",background:selAns===a?"#0047E5":"#fff",
                  border:selAns===a?"1.5px solid #0047E5":"1.5px solid #D0D0D0",
                  borderRadius:100,padding:"7px 16px",cursor:"pointer",transition:"all 0.2s ease",
                }}>{a}</button>
              ))}
            </div>
            {selAns&&<p style={{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#0047E5",textAlign:"center",margin:"8px 0 0",fontWeight:600}}>✓ Got it! This helps Maya style better</p>}
          </div>
        )}
        {answered&&!showQ&&(
          <div style={{background:"#EEF2FF",borderRadius:12,padding:"10px 14px",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:16}}>🎯</span>
            <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:11,color:"#0047E5",margin:0,fontWeight:500}}>Maya now knows you wear this for <strong>{selAns?.toLowerCase()}</strong></p>
          </div>
        )}
        <div style={{height:12}}/>
      </div>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PLACEHOLDER TABS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const PlaceholderTab=({icon,title,subtitle})=>(
  <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 28px",textAlign:"center",background:"#FFFDF8"}}>
    <span style={{fontSize:56,marginBottom:16}}>{icon}</span>
    <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:"#1A1A1A",margin:"0 0 8px"}}>{title}</h2>
    <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:14,color:"#888",lineHeight:1.6,maxWidth:260}}>{subtitle}</p>
    <div style={{marginTop:24,padding:"10px 20px",background:"#F0F4FF",borderRadius:12}}>
      <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,fontWeight:600,color:"#0047E5"}}>Coming in prototype v2</span>
    </div>
  </div>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN APP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function GoStylistPrototype(){
  const [activeTab,setActiveTab]=useState("home");
  const [subScreen,setSubScreen]=useState(null); // "event" | "smartwait" | null

  const navigate=useCallback(tab=>{setActiveTab(tab);setSubScreen(null);},[]);

  const renderContent=()=>{
    if(subScreen==="event") return <StyleAnEvent onBack={()=>setSubScreen(null)}/>;
    if(subScreen==="smartwait") return <SmartWaitScreen onBack={()=>setSubScreen(null)}/>;

    switch(activeTab){
      case "home": return <HomeScreen onNavigate={navigate} onStyleEvent={()=>setSubScreen("event")} onSmartWait={()=>setSubScreen("smartwait")}/>;
      case "wardrobe": return <PlaceholderTab icon="👗" title="My Wardrobe" subtitle="Your digital closet with AI categorisation, wear tracking, and outfit suggestions."/>;
      case "maya": return <PlaceholderTab icon="💬" title="Chat with Maya" subtitle="Your AI styling companion. Ask anything about your wardrobe, events, or personal style."/>;
      case "saved": return <PlaceholderTab icon="♡" title="Saved Looks" subtitle="All your saved outfits, mood boards, and style inspiration in one place."/>;
      case "me": return <PlaceholderTab icon="🦋" title="Style Profile" subtitle="Your style personality, body profile, preferences, and styling history."/>;
      default: return null;
    }
  };

  return(
    <div style={{width:375,height:812,margin:"20px auto",borderRadius:40,overflow:"hidden",boxShadow:"0 20px 80px rgba(0,0,0,0.15),0 2px 8px rgba(0,0,0,0.1)",border:"8px solid #1A1A1A",display:"flex",flexDirection:"column",background:"#1A1A1A",position:"relative"}}>
      <StatusBar/>
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",background:"#FFFDF8"}}>
        {renderContent()}
      </div>
      <BottomNav active={subScreen?null:activeTab} onNavigate={navigate}/>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:wght@400;500;600;700&display=swap');
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
        @keyframes fadeSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes cardIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-12px)}}
        div::-webkit-scrollbar{display:none}
      `}</style>
    </div>
  );
}

const S={
  label:{fontFamily:"'DM Sans',sans-serif",fontSize:13,fontWeight:600,color:"#1A1A1A",display:"block",marginBottom:2},
  hint:{fontFamily:"'DM Sans',sans-serif",fontSize:10,color:"#999",margin:"3px 0 0"},
  dateInput:{fontFamily:"'DM Sans',sans-serif",fontSize:13,color:"#1A1A1A",background:"#fff",border:"1.5px solid #E0E0E0",borderRadius:12,padding:"10px 12px",width:"100%",marginTop:6,boxSizing:"border-box",outline:"none"},
  textarea:{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#1A1A1A",background:"#fff",border:"1.5px solid #E0E0E0",borderRadius:12,padding:"10px 12px",width:"100%",marginTop:6,boxSizing:"border-box",resize:"none",outline:"none",lineHeight:1.5},
};
