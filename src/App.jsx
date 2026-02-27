import { useState, useEffect, useRef } from "react";

// — Kamino Integrations Page Section —
// Three sections: Partner logo ticker, Testimonials carousel, Integration Stories grid

const COLORS = {
  bg: "#0a0e1a",
  surface: "#111827",
  surfaceHover: "#1a2236",
  border: "#1e293b",
  borderLight: "#2a3a52",
  accent: "#3b82f6",
  accentGlow: "rgba(59, 130, 246, 0.15)",
  text: "#e2e8f0",
  textMuted: "#94a3b8",
  textDim: "#64748b",
  white: "#f8fafc",
};

// ——— DATA ———

const partners = [
  { name: "Pyth Network", category: "Oracle" },
  { name: "Jito", category: "LST" },
  { name: "Marinade", category: "LST" },
  { name: "Certora", category: "Security" },
  { name: "OtterSec", category: "Security" },
  { name: "Offside Labs", category: "Audit" },
  { name: "Sec3", category: "Audit" },
  { name: "RE7 Labs", category: "Curator" },
  { name: "Allez Labs", category: "Curator" },
  { name: "Maple", category: "RWA" },
  { name: "PayPal PYUSD", category: "Stablecoin" },
  { name: "Anchorage", category: "Custody" },
  { name: "Ethena", category: "Stablecoin" },
  { name: "Sanctum", category: "LST" },
  { name: "Jupiter", category: "DEX" },
  { name: "Switchboard", category: "Oracle" },
];

const testimonials = [
  {
    quote: "Kamino's vault infrastructure lets us deploy institutional-grade yield strategies with the risk controls our LPs demand. No other Solana protocol comes close.",
    name: "RE7 Labs",
    role: "Vault Curator",
    initials: "R7",
    color: "#6366f1",
  },
  {
    quote: "Integrating Pyth Express Relay with Kamino Swap sets a new standard for on-chain execution — zero slippage, zero MEV, and guaranteed pricing for every trade.",
    name: "Pyth Network",
    role: "Oracle Infrastructure",
    initials: "PY",
    color: "#8b5cf6",
  },
  {
    quote: "The Kamino team's commitment to formal verification and open-source code made our audit process remarkably smooth. This is how DeFi security should work.",
    name: "Certora",
    role: "Formal Verification",
    initials: "CT",
    color: "#10b981",
  },
  {
    quote: "Kamino Lend has become the primary venue for PYUSD lending on Solana. The growth initiative drove real adoption and meaningful yields for depositors.",
    name: "PayPal PYUSD",
    role: "Stablecoin Issuer",
    initials: "PP",
    color: "#0070ba",
  },
  {
    quote: "Allez Labs manages over $500M in Kamino Lend Vaults. The curator architecture gives us the flexibility to build truly differentiated yield products.",
    name: "Allez Labs",
    role: "Vault Curator",
    initials: "AL",
    color: "#f59e0b",
  },
];

const stories = [
  {
    partner: "Pyth Network",
    initials: "PY",
    color: "#8b5cf6",
    bg: "linear-gradient(135deg, #1a1033 0%, #0f0a1f 100%)",
    title: "How Pyth Express Relay Powers Kamino's Next-Gen Swap",
    description:
      "Kamino Meta-Swap leverages Pyth's Express Relay infrastructure to deliver zero-slippage, zero-MEV swaps — setting a new execution standard on Solana.",
    tag: "Infrastructure",
    url: "#",
  },
  {
    partner: "RE7 Labs",
    initials: "R7",
    color: "#6366f1",
    bg: "linear-gradient(135deg, #0f1629 0%, #0a0e1a 100%)",
    title: "RE7 Joins Kamino as Vault Curator for Lend V2",
    description:
      "RE7 Labs brings deep DeFi expertise to curate risk-adjusted yield strategies across Kamino's modular lending markets.",
    tag: "Curators",
    url: "#",
  },
  {
    partner: "Anchorage Digital",
    initials: "AD",
    color: "#3b82f6",
    bg: "linear-gradient(135deg, #0c1a2e 0%, #0a0e1a 100%)",
    title: "Kamino × Anchorage: Institutional Custody Meets DeFi Yield",
    description:
      "How Kamino's sync infrastructure bridges regulated custody with on-chain lending, unlocking DeFi for institutions.",
    tag: "Institutional",
    url: "#",
  },
  {
    partner: "Maple Finance",
    initials: "MF",
    color: "#10b981",
    bg: "linear-gradient(135deg, #0a1f1a 0%, #0a0e1a 100%)",
    title: "Fixed-Rate, Fixed-Term Borrowing Comes to Solana",
    description:
      "Kamino Fixed Rates brings institutional-grade borrowing infrastructure to Solana, powered by Maple's credit expertise and RWA capabilities.",
    tag: "RWA",
    url: "#",
  },
  {
    partner: "Jito",
    initials: "JT",
    color: "#22d3ee",
    bg: "linear-gradient(135deg, #0a1a20 0%, #0a0e1a 100%)",
    title: "JitoSOL Multiply: Maximizing Staking Returns on Kamino",
    description:
      "How Jito's liquid staking token became one of Kamino's most popular Multiply strategies, with immune-to-depeg oracle design.",
    tag: "LST",
    url: "#",
  },
  {
    partner: "PayPal PYUSD",
    initials: "PP",
    color: "#0070ba",
    bg: "linear-gradient(135deg, #0a1525 0%, #0a0e1a 100%)",
    title: "The PYUSD Growth Initiative on Kamino",
    description:
      "Bringing PayPal's stablecoin to Solana DeFi — how the growth initiative drove deep liquidity and competitive yields for PYUSD holders.",
    tag: "Stablecoin",
    url: "#",
  },
];

// ——— COMPONENTS ———

function InitialsAvatar({ initials, color, size = 40 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        background: `linear-gradient(135deg, ${color}22, ${color}44)`,
        border: `1px solid ${color}55`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: size * 0.35,
        color: color,
        letterSpacing: "-0.02em",
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

// ——— PARTNER TICKER ———
function PartnerTicker() {
  const doubled = [...partners, ...partners];
  return (
    <div style={{ overflow: "hidden", position: "relative", padding: "0 0 64px" }}>
      {/* Fade edges */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 120,
          background: `linear-gradient(90deg, ${COLORS.bg}, transparent)`,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: 120,
          background: `linear-gradient(270deg, ${COLORS.bg}, transparent)`,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          display: "flex",
          gap: 12,
          animation: "tickerScroll 40s linear infinite",
          width: "max-content",
        }}
      >
        {doubled.map((p, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 100,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: COLORS.accent,
                opacity: 0.6,
              }}
            />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: COLORS.text,
                letterSpacing: "-0.01em",
              }}
            >
              {p.name}
            </span>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 500,
                color: COLORS.textDim,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {p.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ——— TESTIMONIALS ———
function TestimonialCard({ item, isActive }) {
  return (
    <div
      style={{
        minWidth: 340,
        maxWidth: 340,
        background: isActive ? COLORS.surfaceHover : COLORS.surface,
        border: `1px solid ${isActive ? COLORS.borderLight : COLORS.border}`,
        borderRadius: 16,
        padding: "32px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 24,
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: isActive ? "scale(1)" : "scale(0.97)",
        opacity: isActive ? 1 : 0.7,
        flexShrink: 0,
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <InitialsAvatar initials={item.initials} color={item.color} size={44} />
        <div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.white,
              letterSpacing: "-0.01em",
            }}
          >
            {item.name}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: COLORS.textDim,
              marginTop: 2,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              fontWeight: 500,
            }}
          >
            {item.role}
          </div>
        </div>
      </div>
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 15,
          lineHeight: 1.65,
          color: COLORS.textMuted,
          fontStyle: "italic",
          letterSpacing: "-0.01em",
        }}
      >
        "{item.quote}"
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    const next =
      dir === "left"
        ? Math.max(0, activeIndex - 1)
        : Math.min(testimonials.length - 1, activeIndex + 1);
    setActiveIndex(next);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: next * 356,
        behavior: "smooth",
      });
    }
  };

  return (
    <div style={{ padding: "0 0 80px", maxWidth: 1200, margin: "0 auto" }}>
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 40,
          padding: "0 48px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: COLORS.accent,
              marginBottom: 12,
            }}
          >
            What Partners Say
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "-0.03em",
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            Trusted by the best
            <br />
            <span style={{ color: COLORS.textDim }}>in Solana</span>
          </h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => scroll("left")}
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background: activeIndex === 0 ? "transparent" : COLORS.surface,
              color: activeIndex === 0 ? COLORS.textDim : COLORS.text,
              cursor: activeIndex === 0 ? "default" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              transition: "all 0.2s",
            }}
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background:
                activeIndex === testimonials.length - 1
                  ? "transparent"
                  : COLORS.surface,
              color:
                activeIndex === testimonials.length - 1
                  ? COLORS.textDim
                  : COLORS.text,
              cursor:
                activeIndex === testimonials.length - 1 ? "default" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              transition: "all 0.2s",
            }}
          >
            →
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          gap: 16,
          overflowX: "auto",
          scrollbarWidth: "none",
          padding: "0 48px",
          scrollSnapType: "x mandatory",
        }}
      >
        {testimonials.map((t, i) => (
          <div key={i} style={{ scrollSnapAlign: "start" }}>
            <TestimonialCard item={t} isActive={i === activeIndex} />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginTop: 28,
        }}
      >
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setActiveIndex(i);
              scrollRef.current?.scrollTo({
                left: i * 356,
                behavior: "smooth",
              });
            }}
            style={{
              width: i === activeIndex ? 24 : 8,
              height: 8,
              borderRadius: 100,
              border: "none",
              background: i === activeIndex ? COLORS.accent : COLORS.border,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ——— INTEGRATION STORIES ———
function StoryCard({ story, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={story.url}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        flexDirection: "column",
        borderRadius: 16,
        overflow: "hidden",
        border: `1px solid ${hovered ? COLORS.borderLight : COLORS.border}`,
        background: COLORS.surface,
        transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px ${COLORS.borderLight}`
          : "none",
        cursor: "pointer",
        opacity: 0,
        animation: `fadeSlideUp 0.6s ${index * 0.08}s forwards cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      {/* Logo banner */}
      <div
        style={{
          background: story.bg,
          padding: "36px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage: `linear-gradient(${story.color}40 1px, transparent 1px), linear-gradient(90deg, ${story.color}40 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${story.color}20, transparent 70%)`,
            filter: "blur(30px)",
          }}
        />
        <InitialsAvatar initials={story.initials} color={story.color} size={56} />
      </div>

      {/* Content */}
      <div style={{ padding: "24px 24px 28px", flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Tag */}
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "4px 10px",
            borderRadius: 6,
            background: `${story.color}15`,
            border: `1px solid ${story.color}30`,
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              fontWeight: 600,
              color: story.color,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {story.tag}
          </span>
        </div>

        {/* Partner name */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: COLORS.textDim,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {story.partner}
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 17,
            fontWeight: 600,
            color: COLORS.white,
            letterSpacing: "-0.02em",
            lineHeight: 1.35,
            margin: 0,
          }}
        >
          {story.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: COLORS.textMuted,
            lineHeight: 1.6,
            margin: 0,
            flex: 1,
          }}
        >
          {story.description}
        </p>

        {/* Read more */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginTop: 8,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            fontWeight: 600,
            color: hovered ? COLORS.accent : COLORS.textDim,
            transition: "color 0.2s",
          }}
        >
          Read story
          <span
            style={{
              transition: "transform 0.2s",
              transform: hovered ? "translateX(3px)" : "translateX(0)",
              display: "inline-block",
            }}
          >
            →
          </span>
        </div>
      </div>
    </a>
  );
}

function StoriesSection() {
  return (
    <div style={{ padding: "0 48px 80px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ marginBottom: 40 }}>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: COLORS.accent,
            marginBottom: 12,
          }}
        >
          Integration Stories
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: "-0.03em",
            margin: 0,
            lineHeight: 1.15,
          }}
        >
          Built with the best
          <br />
          <span style={{ color: COLORS.textDim }}>of Solana's ecosystem</span>
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            color: COLORS.textMuted,
            marginTop: 16,
            maxWidth: 560,
            lineHeight: 1.6,
            letterSpacing: "-0.01em",
          }}
        >
          Kamino integrates best-in-class infrastructure, curators, and protocols
          to power the financial layer of Solana.
        </p>
      </div>

      {/* Stories Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {stories.map((story, i) => (
          <StoryCard key={i} story={story} index={i} />
        ))}
      </div>
    </div>
  );
}

// ——— STATS BAR ———
function StatsBar() {
  const stats = [
    { value: "$4B+", label: "Total Value Locked" },
    { value: "20", label: "Security Audits" },
    { value: "0", label: "Critical Vulnerabilities" },
    { value: "16+", label: "Integration Partners" },
  ];

  return (
    <div
      style={{
        margin: "0 auto 80px",
        maxWidth: 1104,
        padding: "40px 48px",
        background: `linear-gradient(135deg, ${COLORS.surface} 0%, ${COLORS.bg} 100%)`,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 20,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          left: "30%",
          width: 400,
          height: 200,
          background: `radial-gradient(ellipse, ${COLORS.accentGlow}, transparent 70%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            textAlign: "center",
            position: "relative",
            flex: 1,
            borderRight:
              i < stats.length - 1
                ? `1px solid ${COLORS.border}`
                : "none",
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
              fontSize: 40,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            {s.value}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: COLORS.textDim,
              marginTop: 8,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

// ——— ECOSYSTEM BY CATEGORY ———

const ecosystemCategories = [
  {
    id: "institutional",
    label: "Institutional",
    icon: "🏛",
    color: "#3b82f6",
    description: "Regulated custody, compliance, and institutional-grade access to Kamino's DeFi infrastructure.",
    partners: [
      { name: "Anchorage Digital", description: "Qualified custodian enabling institutional access to Kamino yield products via secure sync infrastructure.", initials: "AD", url: "#" },
      { name: "Maple Finance", description: "Powering fixed-rate, fixed-term borrowing for institutions and RWA collateral on Solana.", initials: "MF", url: "#" },
      { name: "Fireblocks", description: "Enterprise-grade wallet infrastructure and MPC custody for institutional Kamino depositors.", initials: "FB", url: "#" },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: "⚡",
    color: "#8b5cf6",
    description: "The oracle, execution, and security stack that powers every Kamino transaction.",
    partners: [
      { name: "Pyth Network", description: "High-frequency oracle data and Express Relay powering Kamino Swap's zero-slippage execution engine.", initials: "PY", url: "#" },
      { name: "Jito", description: "Liquid staking and MEV infrastructure — JitoSOL is one of Kamino's most popular Multiply assets.", initials: "JT", url: "#" },
      { name: "Switchboard", description: "Decentralized oracle feeds providing supplementary price data across Kamino's lending markets.", initials: "SB", url: "#" },
      { name: "Certora", description: "Formal verification proving mathematical correctness of Kamino's vault and lending smart contracts.", initials: "CT", url: "#" },
      { name: "OtterSec", description: "Security audits across the Kamino codebase — contributing to 20 external audits with zero critical vulnerabilities.", initials: "OS", url: "#" },
      { name: "Offside Labs", description: "Smart contract audit firm providing independent security review of Kamino's protocol infrastructure.", initials: "OL", url: "#" },
    ],
  },
  {
    id: "curators",
    label: "Curators",
    icon: "🧠",
    color: "#f59e0b",
    description: "Expert risk managers who allocate capital across Kamino's modular lending markets to maximize risk-adjusted yield.",
    partners: [
      { name: "Allez Labs", description: "Managing $500M+ in Kamino Lend Vaults with institutional-grade risk frameworks and dynamic allocation strategies.", initials: "AL", url: "#" },
      { name: "Steakhouse Finance", description: "RWA-focused risk curators bringing real-world asset expertise to Kamino's lending market parameter design.", initials: "SH", url: "#" },
      { name: "Gauntlet", description: "Quantitative risk modeling and simulation powering optimized market parameters across Kamino's lending infrastructure.", initials: "GT", url: "#" },
    ],
  },
  {
    id: "stablecoins",
    label: "Stablecoins",
    icon: "🪙",
    color: "#10b981",
    description: "Stablecoin issuers integrated into Kamino's lending and yield infrastructure.",
    partners: [
      { name: "PayPal PYUSD", description: "The PYUSD Growth Initiative brought deep lending liquidity and competitive yields for PayPal's stablecoin on Solana.", initials: "PP", url: "#" },
      { name: "Ethena (USDe)", description: "Ethena's synthetic dollar integrated across Kamino's lending markets as collateral and borrowable asset.", initials: "EN", url: "#" },
      { name: "CASH", description: "CASH Growth Initiative delivering lend vaults, looping strategies, and multiply positions for CASH holders.", initials: "CA", url: "#" },
      { name: "USDC (Circle)", description: "The most liquid lending and borrowing asset on Kamino, anchoring the platform's USD Benchmark Rate.", initials: "UC", url: "#" },
    ],
  },
];

function CategoryPartnerCard({ partner, color, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={partner.url}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "flex",
        alignItems: "flex-start",
        gap: 16,
        padding: "20px 22px",
        background: hovered ? COLORS.surfaceHover : "transparent",
        border: `1px solid ${hovered ? COLORS.borderLight : COLORS.border}`,
        borderRadius: 14,
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "pointer",
        opacity: 0,
        animation: `fadeSlideUp 0.5s ${index * 0.06}s forwards cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      <InitialsAvatar initials={partner.initials} color={color} size={40} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              fontWeight: 600,
              color: COLORS.white,
              letterSpacing: "-0.01em",
            }}
          >
            {partner.name}
          </div>
          <span
            style={{
              fontSize: 14,
              color: hovered ? COLORS.accent : COLORS.textDim,
              transition: "all 0.2s",
              transform: hovered ? "translateX(2px)" : "translateX(0)",
              display: "inline-block",
              flexShrink: 0,
            }}
          >
            →
          </span>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: COLORS.textMuted,
            lineHeight: 1.55,
            margin: "6px 0 0",
            letterSpacing: "-0.01em",
          }}
        >
          {partner.description}
        </p>
      </div>
    </a>
  );
}

function CategorySection({ category, index }) {
  return (
    <div
      style={{
        opacity: 0,
        animation: `fadeSlideUp 0.6s ${index * 0.12}s forwards cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
    >
      {/* Category header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: `${category.color}12`,
            border: `1px solid ${category.color}25`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}
        >
          {category.icon}
        </div>
        <div>
          <h3
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 20,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: "-0.02em",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {category.label}
          </h3>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 500,
              color: COLORS.textDim,
              marginTop: 2,
            }}
          >
            {category.partners.length} partner{category.partners.length !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      {/* Category description */}
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: COLORS.textMuted,
          lineHeight: 1.6,
          margin: "0 0 20px",
          maxWidth: 500,
          letterSpacing: "-0.01em",
        }}
      >
        {category.description}
      </p>

      {/* Partner cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {category.partners.map((p, i) => (
          <CategoryPartnerCard key={i} partner={p} color={category.color} index={i} />
        ))}
      </div>
    </div>
  );
}

function EcosystemByCategory() {
  const [activeCategory, setActiveCategory] = useState("institutional");
  const active = ecosystemCategories.find((c) => c.id === activeCategory);

  return (
    <div style={{ padding: "0 48px 100px", maxWidth: 1200, margin: "0 auto" }}>
      {/* Divider */}
      <div
        style={{
          height: 1,
          background: `linear-gradient(90deg, transparent, ${COLORS.border}, transparent)`,
          marginBottom: 64,
        }}
      />

      {/* Section header */}
      <div style={{ marginBottom: 40 }}>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: COLORS.accent,
            marginBottom: 12,
          }}
        >
          Ecosystem Directory
        </div>
        <h2
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: 36,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: "-0.03em",
            margin: 0,
            lineHeight: 1.15,
          }}
        >
          Explore by category
        </h2>
      </div>

      {/* Category tabs */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginBottom: 40,
          padding: 4,
          background: COLORS.surface,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 14,
          width: "fit-content",
        }}
      >
        {ecosystemCategories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 22px",
                borderRadius: 10,
                border: "none",
                background: isActive
                  ? `${cat.color}18`
                  : "transparent",
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 10,
                    border: `1px solid ${cat.color}35`,
                    pointerEvents: "none",
                  }}
                />
              )}
              <span style={{ fontSize: 16 }}>{cat.icon}</span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  color: isActive ? cat.color : COLORS.textDim,
                  letterSpacing: "-0.01em",
                  transition: "color 0.25s",
                }}
              >
                {cat.label}
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: isActive ? cat.color : COLORS.textDim,
                  opacity: isActive ? 0.7 : 0.5,
                  transition: "all 0.25s",
                }}
              >
                {cat.partners.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active category content */}
      {active && (
        <div key={active.id}>
          {/* Category description */}
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 15,
              color: COLORS.textMuted,
              lineHeight: 1.6,
              margin: "0 0 28px",
              maxWidth: 560,
              letterSpacing: "-0.01em",
            }}
          >
            {active.description}
          </p>

          {/* Partner cards — single column */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              maxWidth: 680,
            }}
          >
            {active.partners.map((p, i) => (
              <CategoryPartnerCard
                key={`${active.id}-${i}`}
                partner={p}
                color={active.color}
                index={i}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ——— MAIN EXPORT ———
export default function KaminoIntegrations() {
  return (
    <div
      style={{
        background: COLORS.bg,
        minHeight: "100vh",
        paddingTop: 80,
        paddingBottom: 40,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          opacity: 0.015,
          backgroundImage: `radial-gradient(${COLORS.accent} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      {/* Top ambient glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 800,
          height: 400,
          background: `radial-gradient(ellipse, ${COLORS.accent}08, transparent 70%)`,
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Page title */}
      <div
        style={{
          textAlign: "center",
          marginBottom: 64,
          padding: "0 48px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 100,
            background: COLORS.accentGlow,
            border: `1px solid ${COLORS.accent}30`,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: COLORS.accent,
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: COLORS.accent,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Ecosystem
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Space Grotesk', 'DM Sans', sans-serif",
            fontSize: 56,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
            margin: "0 auto",
            maxWidth: 700,
          }}
        >
          Building the next generation of{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, #8b5cf6)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            credit infrastructure on Solana
          </span>
        </h1>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            color: COLORS.textMuted,
            marginTop: 20,
            maxWidth: 540,
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: 1.6,
            letterSpacing: "-0.01em",
          }}
        >
          Kamino partners with best-in-class protocols, curators, and
          infrastructure providers to build the most trusted DeFi platform on
          Solana.
        </p>
      </div>

      {/* Partner ticker */}
      <PartnerTicker />

      {/* Stats */}
      <StatsBar />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Integration Stories */}
      <StoriesSection />

      {/* Categorized Ecosystem */}
      <EcosystemByCategory />

      {/* Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Space+Grotesk:wght@500;600;700&display=swap');
        
        * { box-sizing: border-box; }
        
        ::-webkit-scrollbar { display: none; }
        
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
