import { useState, useEffect, useRef } from "react";

const menuData = [
  {
    category: "Classic Pizzas",
    emoji: "🍕",
    items: [
      { name: "The All-American", desc: "Tomato sauce, mozzarella, pepperoni, ground beef, jalapeños", price: "$120", tag: "BESTSELLER" },
      { name: "BBQ Smokehouse", desc: "BBQ sauce, smoked chicken, bacon, onion rings, cheddar", price: "$145", tag: "HOT" },
      { name: "Four Cheese Melt", desc: "Mozzarella, cheddar, gouda, cream cheese blend", price: "$135", tag: "" },
      { name: "Meat Lovers", desc: "Pepperoni, sausage, bacon, ham, ground beef", price: "$160", tag: "POPULAR" },
    ],
  },
  {
    category: "Specialty Pies",
    emoji: "⭐",
    items: [
      { name: "Buffalo Chicken", desc: "Buffalo sauce, crispy chicken, blue cheese, celery", price: "$155", tag: "NEW" },
      { name: "The Cowboy", desc: "BBQ base, pulled pork, pickles, coleslaw, mustard drizzle", price: "$170", tag: "HOT" },
      { name: "Veggie Supreme", desc: "Bell peppers, mushrooms, onions, olives, banana peppers", price: "$130", tag: "" },
      { name: "Mac & Cheese", desc: "Creamy mac sauce, elbow pasta, bacon crumbles, breadcrumbs", price: "$150", tag: "NEW" },
    ],
  },
  {
    category: "Sides & Apps",
    emoji: "🍗",
    items: [
      { name: "Loaded Potato Skins", desc: "Cheddar, bacon, sour cream, green onions", price: "$75", tag: "" },
      { name: "Boneless Wings", desc: "Choice of sauce: Buffalo, BBQ, Honey Garlic or Ranch", price: "$95", tag: "POPULAR" },
      { name: "Mozzarella Sticks", desc: "Golden fried, served with marinara dipping sauce", price: "$70", tag: "" },
    ],
  },
  {
    category: "Desserts",
    emoji: "🍨",
    items: [
      { name: "Cookie Dough Bites", desc: "Warm chocolate chip cookie dough, vanilla ice cream", price: "$75", tag: "" },
      { name: "S'mores Brownie", desc: "Fudge brownie, marshmallow, graham cracker, chocolate drizzle", price: "$80", tag: "NEW" },
      { name: "Cinnamon Knots", desc: "Soft dough, cinnamon sugar, cream cheese frosting", price: "$65", tag: "POPULAR" },
    ],
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

function AnimatedSection({ children, delay = 0, direction = "up" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(50px)", left: "translateX(-50px)", right: "translateX(50px)" };
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translate(0)" : transforms[direction],
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function MenuItem({ item }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#c8102e" : "#1a1a1a",
        border: "3px solid #c8102e",
        padding: "20px",
        transition: "all 0.25s ease",
        position: "relative",
        cursor: "default",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 40px rgba(200,16,46,0.4)" : "none",
      }}
    >
      {item.tag && (
        <div style={{
          position: "absolute", top: "-3px", right: "12px",
          background: item.tag === "NEW" ? "#FFD700" : item.tag === "HOT" ? "#FF4500" : "#ffffff",
          color: "#000", fontSize: "9px", fontWeight: 900,
          letterSpacing: "2px", padding: "4px 10px",
          fontFamily: "'Black Han Sans', sans-serif",
        }}>
          {item.tag}
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", gap: "12px" }}>
        <span style={{ fontSize: "16px", fontWeight: 900, color: "#fff", fontFamily: "'Black Han Sans', sans-serif", letterSpacing: "1px", textTransform: "uppercase", lineHeight: 1.2 }}>
          {item.name}
        </span>
        <span style={{ fontSize: "18px", fontWeight: 900, color: hovered ? "#FFD700" : "#c8102e", fontFamily: "'Black Han Sans', sans-serif", whiteSpace: "nowrap" }}>
          {item.price}
        </span>
      </div>
      <p style={{ fontSize: "12px", color: hovered ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.5)", lineHeight: 1.6, fontFamily: "'Barlow', sans-serif" }}>
        {item.desc}
      </p>
    </div>
  );
}

export default function PizzeriaAmericana() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Home", "About", "Menu", "Contact"];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Barlow', sans-serif", background: "#111", color: "#fff", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Barlow:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes pulse-ring { 0%,100% { transform: translate(-50%,-50%) scale(1); opacity:0.3; } 50% { transform: translate(-50%,-50%) scale(1.05); opacity:0.6; } }
        @keyframes flicker { 0%,95%,100% { opacity:1; } 96%,98% { opacity:0.8; } 97%,99% { opacity:0.95; } }
        @keyframes bounce-badge { 0%,100% { transform: rotate(-2deg) scale(1); } 50% { transform: rotate(-2deg) scale(1.06); } }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-10px); } to { opacity:1; transform:translateY(0); } }
        .tab-btn:hover { background: #c8102e !important; color: #fff !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #c8102e; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 100,
        background: scrolled ? "rgba(17,17,17,0.98)" : "rgba(17,17,17,0.7)",
        borderBottom: scrolled ? "3px solid #c8102e" : "none",
        transition: "all 0.3s ease",
        padding: isMobile ? "14px 20px" : "16px 48px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "17px" : "24px", letterSpacing: "2px", color: "#c8102e", textTransform: "uppercase" }}>
            🍕 Joe's Pizzeria
          </div>
          {!isMobile && (
            <ul style={{ display: "flex", gap: "32px", listStyle: "none" }}>
              {navLinks.map(l => (
                <li key={l}>
                  <span onClick={() => scrollTo(l)}
                    style={{ color: "#fff", fontSize: "13px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer" }}
                    onMouseEnter={e => e.target.style.color = "#c8102e"}
                    onMouseLeave={e => e.target.style.color = "#fff"}>
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {!isMobile && (
            <button onClick={() => scrollTo("Contact")}
              style={{ background: "#c8102e", color: "#fff", border: "none", padding: "10px 24px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "13px", letterSpacing: "2px", cursor: "pointer", textTransform: "uppercase" }}>
              ORDER NOW
            </button>
          )}
          {isMobile && (
            <button onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "transparent", border: "2px solid #c8102e", color: "#c8102e", padding: "6px 12px", fontSize: "20px", cursor: "pointer", lineHeight: 1 }}>
              {menuOpen ? "✕" : "☰"}
            </button>
          )}
        </div>
        {isMobile && menuOpen && (
          <div style={{ animation: "slideDown 0.25s ease", borderTop: "1px solid #c8102e", marginTop: "14px", paddingTop: "14px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {navLinks.map(l => (
              <span key={l} onClick={() => scrollTo(l)}
                style={{ color: "#fff", fontSize: "15px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", paddingBottom: "8px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                {l}
              </span>
            ))}
            <button onClick={() => scrollTo("Contact")}
              style={{ background: "#c8102e", color: "#fff", border: "none", padding: "12px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "14px", letterSpacing: "2px", cursor: "pointer", textTransform: "uppercase" }}>
              ORDER NOW
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh",
        background: `radial-gradient(ellipse at center, rgba(200,16,46,0.2) 0%, transparent 65%),
          repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.015) 60px, rgba(255,255,255,0.015) 61px),
          repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.015) 60px, rgba(255,255,255,0.015) 61px), #111`,
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        textAlign: "center", padding: isMobile ? "120px 20px 80px" : "0 24px",
        position: "relative",
      }}>
        {!isMobile && (
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            width: "700px", height: "700px", borderRadius: "50%",
            border: "2px solid rgba(200,16,46,0.2)",
            animation: "pulse-ring 4s ease infinite", pointerEvents: "none",
          }} />
        )}
        <div style={{
          background: "#FFD700", color: "#111", fontFamily: "'Black Han Sans', sans-serif",
          fontSize: "11px", letterSpacing: "2px", padding: "6px 16px", marginBottom: "24px",
          textTransform: "uppercase", opacity: heroLoaded ? 1 : 0, transition: "opacity 0.6s ease 0.1s",
          animation: "bounce-badge 2.5s ease infinite", display: "inline-block",
        }}>
          ⚡ Since 1992 · Best Pizza in Town
        </div>
        <h1 style={{
          fontFamily: "'Black Han Sans', sans-serif",
          fontSize: isMobile ? "clamp(70px, 20vw, 110px)" : "clamp(70px, 13vw, 160px)",
          textTransform: "uppercase", lineHeight: 0.85, letterSpacing: "-2px", color: "#fff",
          opacity: heroLoaded ? 1 : 0, transform: heroLoaded ? "scale(1)" : "scale(0.9)",
          transition: "all 0.7s ease 0.3s",
          animation: heroLoaded ? "flicker 8s infinite 2s" : "none",
        }}>
          JOE'S<br /><span style={{ color: "#c8102e" }}>PIZZA</span>
        </h1>
        <p style={{
          fontSize: isMobile ? "11px" : "16px", fontWeight: 600, letterSpacing: "4px",
          textTransform: "uppercase", color: "rgba(255,255,255,0.5)",
          marginTop: "16px", marginBottom: "32px",
          opacity: heroLoaded ? 1 : 0, transition: "opacity 0.7s ease 0.5s",
        }}>
          Hot. Fresh. American. Always.
        </p>
        <div style={{
          display: "flex", gap: "12px", flexDirection: isMobile ? "column" : "row",
          width: isMobile ? "100%" : "auto", maxWidth: isMobile ? "300px" : "none",
          opacity: heroLoaded ? 1 : 0, transition: "opacity 0.7s ease 0.6s",
        }}>
          <button onClick={() => scrollTo("Menu")}
            style={{ background: "#c8102e", color: "#fff", border: "none", padding: "16px 36px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "14px", letterSpacing: "2px", cursor: "pointer", textTransform: "uppercase", boxShadow: "4px 4px 0 #7a0a1d" }}>
            SEE MENU 🍕
          </button>
          <button onClick={() => scrollTo("Contact")}
            style={{ background: "transparent", color: "#fff", border: "3px solid #fff", padding: "16px 36px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "14px", letterSpacing: "2px", cursor: "pointer", textTransform: "uppercase" }}>
            FIND US 📍
          </button>
        </div>
        <div style={{
          display: "flex", gap: isMobile ? "32px" : "60px",
          marginTop: isMobile ? "48px" : "0",
          position: isMobile ? "relative" : "absolute",
          bottom: isMobile ? "auto" : "40px",
          opacity: heroLoaded ? 1 : 0, transition: "opacity 0.7s ease 0.9s",
        }}>
          {[["500+", "Daily Orders"], ["30min", "Avg. Delivery"], ["4.9★", "Rating"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "22px" : "28px", color: "#c8102e" }}>{n}</div>
              <div style={{ fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: "#c8102e", padding: "12px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", whiteSpace: "nowrap", width: "200%" }}>
          {[...Array(10)].map((_, i) => (
            <span key={i} style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "13px", letterSpacing: "3px", color: "#fff", marginRight: "48px", textTransform: "uppercase" }}>
              🔥 FRESH DOUGH DAILY &nbsp;·&nbsp; 🧀 PREMIUM CHEESE &nbsp;·&nbsp; 🍕 OVER 20 TOPPINGS &nbsp;·&nbsp; ⚡ FAST DELIVERY
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" style={{ padding: isMobile ? "60px 20px" : "100px 48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "80px", alignItems: "center" }}>
          <AnimatedSection direction={isMobile ? "up" : "left"}>
            <div style={{ background: "#1a1a1a", border: "3px solid #c8102e", padding: isMobile ? "32px 24px" : "48px", position: "relative" }}>
              <div style={{ position: "absolute", top: "-14px", left: "20px", background: "#c8102e", fontFamily: "'Black Han Sans', sans-serif", fontSize: "10px", letterSpacing: "3px", padding: "5px 14px", color: "#fff" }}>
                OUR STORY
              </div>
              <h3 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "34px" : "46px", textTransform: "uppercase", lineHeight: 1, marginBottom: "20px", color: "#fff" }}>
                BORN IN<br /><span style={{ color: "#c8102e" }}>BROOKLYN.</span><br />RAISED<br />EVERYWHERE.
              </h3>
              <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: "14px" }}>
                Joe opened this joint in 1992 with a $500 dough mixer, a family recipe, and one simple rule: <strong style={{ color: "#fff" }}>never compromise on quality.</strong> Three decades later, nothing's changed except the size of the line out the door.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection direction={isMobile ? "up" : "right"} delay={isMobile ? 0 : 0.15}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                ["🔥", "Wood-Fired Oven", "Every pizza baked at 850°F for that perfect char"],
                ["🧀", "Fresh Daily", "Dough made every morning, never frozen"],
                ["🚀", "30-Min Guarantee", "Hot pizza at your door or your next one's free"],
              ].map(([icon, title, desc]) => (
                <div key={title} style={{ display: "flex", gap: "16px", alignItems: "flex-start", background: "#1a1a1a", padding: "18px 20px", borderLeft: "4px solid #c8102e" }}>
                  <span style={{ fontSize: "24px" }}>{icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "15px", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>{title}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ background: "#0d0d0d", padding: isMobile ? "60px 20px 80px" : "80px 48px 100px" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "11px", letterSpacing: "5px", color: "#c8102e", textTransform: "uppercase", marginBottom: "12px" }}>★ What We're Serving ★</div>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "56px" : "clamp(48px, 7vw, 90px)", textTransform: "uppercase", lineHeight: 0.9, color: "#fff" }}>THE MENU</h2>
            <div style={{ width: "80px", height: "4px", background: "#c8102e", margin: "16px auto 0" }} />
          </div>
        </AnimatedSection>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "36px", flexWrap: "wrap", padding: "0 4px" }}>
          {menuData.map((cat, i) => (
            <button key={i} className="tab-btn" onClick={() => setActiveCategory(i)}
              style={{
                padding: isMobile ? "9px 12px" : "12px 24px",
                fontFamily: "'Black Han Sans', sans-serif",
                fontSize: isMobile ? "10px" : "13px", letterSpacing: "1px", textTransform: "uppercase",
                cursor: "pointer", border: "3px solid #c8102e",
                background: activeCategory === i ? "#c8102e" : "transparent",
                color: "#fff", transition: "all 0.2s",
                boxShadow: activeCategory === i ? "3px 3px 0 #7a0a1d" : "none",
              }}>
              {cat.emoji} {cat.category}
            </button>
          ))}
        </div>
        <div key={activeCategory} style={{
          maxWidth: "960px", margin: "0 auto",
          display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: "14px", animation: "fadeInUp 0.4s ease",
        }}>
          {menuData[activeCategory].items.map((item, i) => <MenuItem key={i} item={item} />)}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: isMobile ? "60px 20px" : "100px 48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : "64px" }}>
          <AnimatedSection direction={isMobile ? "up" : "left"}>
            <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "11px", letterSpacing: "5px", color: "#c8102e", textTransform: "uppercase", marginBottom: "14px" }}>Come Find Us</div>
            <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "48px" : "clamp(40px, 5vw, 64px)", textTransform: "uppercase", lineHeight: 0.9, marginBottom: "32px" }}>
              WE'RE<br /><span style={{ color: "#c8102e" }}>OPEN</span><br />FOR YOU
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                ["📍", "Address", "247 Main Street\nDowntown, City"],
                ["📞", "Phone", "+52 55 1234 5678\nCall to order or reserve"],
                ["🕐", "Hours", "Mon–Thu: 11am – 10pm\nFri–Sun: 11am – Midnight"],
                ["📧", "Email", "orders@joespizzeria.mx"],
              ].map(([icon, label, val]) => (
                <div key={label} style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "14px 18px", background: "#1a1a1a", borderLeft: "4px solid #c8102e" }}>
                  <span style={{ fontSize: "20px" }}>{icon}</span>
                  <div>
                    <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#c8102e", marginBottom: "4px" }}>{label}</div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.7 }}>
                      {val.split("\n").map((line, i) => <span key={i}>{line}{i < val.split("\n").length - 1 && <br />}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection direction={isMobile ? "up" : "right"} delay={isMobile ? 0 : 0.15}>
            <div style={{ background: "#1a1a1a", border: "3px solid #c8102e", padding: isMobile ? "28px 20px" : "40px" }}>
              <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "18px", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "16px", color: "#c8102e" }}>📲 Order Direct</div>
              <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: "13px", marginBottom: "24px" }}>
                Skip the apps. Order direct for the best price, fastest delivery, and deals you won't find anywhere else.
              </p>
              <button style={{ width: "100%", background: "#c8102e", color: "#fff", border: "none", padding: "16px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "14px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", boxShadow: "4px 4px 0 #7a0a1d", marginBottom: "10px", display: "block" }}>
                🍕 CALL TO ORDER
              </button>
              <button style={{ width: "100%", background: "#25D366", color: "#fff", border: "none", padding: "16px", fontFamily: "'Black Han Sans', sans-serif", fontSize: "14px", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", boxShadow: "4px 4px 0 #128C7E", display: "block" }}>
                💬 ORDER ON WHATSAPP
              </button>
              <div style={{ marginTop: "24px", padding: "18px", background: "#111", textAlign: "center" }}>
                <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "13px", color: "#FFD700", letterSpacing: "2px", marginBottom: "8px" }}>⭐⭐⭐⭐⭐</div>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", fontStyle: "italic", lineHeight: 1.7 }}>
                  "Best pizza I've had outside of New York.<br />Joe's is the real deal."
                </p>
                <p style={{ color: "#c8102e", fontSize: "10px", letterSpacing: "2px", marginTop: "10px", fontFamily: "'Black Han Sans', sans-serif" }}>— TIME OUT MAGAZINE</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FOOTER */}
      <div style={{ background: "#c8102e", padding: "12px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marquee 25s linear infinite", whiteSpace: "nowrap", width: "200%" }}>
          {[...Array(12)].map((_, i) => (
            <span key={i} style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "12px", letterSpacing: "3px", color: "#fff", marginRight: "48px" }}>
              🍕 JOE'S PIZZERIA &nbsp;·&nbsp; OPEN 7 DAYS &nbsp;·&nbsp; HOT & FRESH
            </span>
          ))}
        </div>
      </div>
      <footer style={{
        background: "#0d0d0d", borderTop: "3px solid #1a1a1a",
        padding: isMobile ? "20px" : "28px 48px",
        display: "flex", flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between", alignItems: "center",
        gap: isMobile ? "8px" : "0", textAlign: "center",
      }}>
        <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: "18px", color: "#c8102e", letterSpacing: "2px" }}>🍕 JOE'S PIZZERIA</div>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", letterSpacing: "1px" }}>© 2024 · All Rights Reserved · Made with ❤️ & 🍕</div>
      </footer>
    </div>
  );
}