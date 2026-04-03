"use client";

import { useState } from "react";

const CATEGORIES = [
  { id: "all", label: "All Trades", icon: "⚡" },
  { id: "electrician", label: "Electricians", icon: "🔌" },
  { id: "plumber", label: "Plumbers", icon: "🔧" },
  { id: "carpenter", label: "Carpenters", icon: "🪚" },
  { id: "painter", label: "Painters", icon: "🎨" },
  { id: "landscaper", label: "Landscapers", icon: "🌿" },
  { id: "tiler", label: "Tilers", icon: "🧱" },
  { id: "roofer", label: "Roofers", icon: "🏠" },
  { id: "builder", label: "Builders", icon: "🏗️" },
];

const PROJECTS = [
  { id: 1, tradie: "Mitchell Sparks Electrical", tradieAvatar: "MS", category: "electrician", title: "Full Home Rewire — Paddington QLD", desc: "Complete rewire of a heritage Queenslander including smart home integration, LED downlights throughout, and new switchboard upgrade.", rating: 4.9, reviews: 127, location: "Brisbane, QLD", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop", price: "$$", verified: true, featured: true },
  { id: 2, tradie: "AquaFlow Plumbing", tradieAvatar: "AF", category: "plumber", title: "Luxury Bathroom Renovation — Toorak", desc: "High-end bathroom fit-out with freestanding bath, rainfall shower, heated towel rails, and underfloor heating. All copper piping replaced.", rating: 4.8, reviews: 89, location: "Melbourne, VIC", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: true },
  { id: 3, tradie: "Jarrah & Co Carpentry", tradieAvatar: "JC", category: "carpenter", title: "Custom Built-in Wardrobes — Fremantle", desc: "Floor-to-ceiling built-in wardrobes in Jarrah timber with soft-close drawers, LED strip lighting, and integrated shoe rack.", rating: 5.0, reviews: 64, location: "Perth, WA", img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop", price: "$$", verified: true, featured: false },
  { id: 4, tradie: "True Colour Painters", tradieAvatar: "TC", category: "painter", title: "Heritage Home Exterior Repaint — Glebe", desc: "Full exterior repaint of a Federation home. Includes lead paint removal, timber repair, 3-coat Dulux Weathershield system in heritage palette.", rating: 4.7, reviews: 203, location: "Sydney, NSW", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=400&fit=crop", price: "$$", verified: true, featured: false },
  { id: 5, tradie: "GreenScape Landscapes", tradieAvatar: "GS", category: "landscaper", title: "Native Garden Transformation — Adelaide Hills", desc: "Complete backyard redesign with native plantings, sandstone retaining walls, automated irrigation, and a fire pit area.", rating: 4.9, reviews: 156, location: "Adelaide, SA", img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: true },
  { id: 6, tradie: "Precision Tiling Co", tradieAvatar: "PT", category: "tiler", title: "Herringbone Kitchen Splashback — Surry Hills", desc: "Handmade subway tiles in herringbone pattern with matching grout. Waterproofing and tile preparation included.", rating: 4.8, reviews: 91, location: "Sydney, NSW", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop", price: "$$", verified: false, featured: false },
  { id: 7, tradie: "TopDeck Roofing", tradieAvatar: "TD", category: "roofer", title: "Colorbond Re-Roof — Geelong", desc: "Full roof replacement in Colorbond Surfmist. Includes new guttering, fascia, and whirlybird ventilation. 20-year warranty.", rating: 4.6, reviews: 78, location: "Geelong, VIC", img: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: false },
  { id: 8, tradie: "Ironbark Constructions", tradieAvatar: "IC", category: "builder", title: "Granny Flat Build — Castle Hill", desc: "60sqm 2-bedroom granny flat, fully compliant. Polished concrete floors, modern kitchen, and private courtyard.", rating: 4.9, reviews: 214, location: "Sydney, NSW", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: true },
  { id: 9, tradie: "Bright Spark Electric", tradieAvatar: "BS", category: "electrician", title: "Solar Panel Installation — Noosa", desc: "13.2kW rooftop solar system with Tesla Powerwall battery backup. Full monitoring app setup and grid connection.", rating: 4.8, reviews: 145, location: "Sunshine Coast, QLD", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: false },
  { id: 10, tradie: "Bushland Landscapes", tradieAvatar: "BL", category: "landscaper", title: "Pool Surround & Deck — Mosman", desc: "Spotted gum timber decking around new pool with frameless glass fencing, outdoor shower, and garden lighting.", rating: 5.0, reviews: 67, location: "Sydney, NSW", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: true },
  { id: 11, tradie: "CraftWood Carpentry", tradieAvatar: "CW", category: "carpenter", title: "Timber Staircase — Newtown", desc: "Custom floating timber staircase in American Oak with glass balustrade and concealed LED stair lighting.", rating: 4.7, reviews: 53, location: "Sydney, NSW", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop", price: "$$$", verified: true, featured: false },
  { id: 12, tradie: "FlowRight Plumbing", tradieAvatar: "FR", category: "plumber", title: "Gas Hot Water System Install — Brunswick", desc: "Rinnai Infinity 26 continuous flow hot water system. Includes removal of old tank unit, gas fitting, and tempering valve.", rating: 4.6, reviews: 182, location: "Melbourne, VIC", img: "https://images.unsplash.com/photo-1585128903994-9788298932a4?w=600&h=400&fit=crop", price: "$", verified: true, featured: false },
];

type Project = typeof PROJECTS[0];

const StarRatingInline = ({ rating, size = 14 }: { rating: number; size?: number }) => {
  const full = Math.floor(rating);
  const partial = rating - full;
  return (
    <span style={{ display: "inline-flex", gap: 1, alignItems: "center" }}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20">
          <polygon
            points="10,1 12.5,7.5 19.5,7.5 13.5,12 15.5,19 10,14.5 4.5,19 6.5,12 0.5,7.5 7.5,7.5"
            fill={i < full ? "#F59E0B" : i === full && partial > 0 ? `url(#partial-${size}-${i})` : "#3a3a3a"}
            stroke="#F59E0B"
            strokeWidth="0.5"
          />
          {i === full && partial > 0 && (
            <defs>
              <linearGradient id={`partial-${size}-${i}`}>
                <stop offset={`${partial * 100}%`} stopColor="#F59E0B" />
                <stop offset={`${partial * 100}%`} stopColor="#3a3a3a" />
              </linearGradient>
            </defs>
          )}
        </svg>
      ))}
    </span>
  );
};

const ProjectCard = ({ project, onClick, index }: { project: Project; onClick: (p: Project) => void; index: number }) => {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: "pointer",
        borderRadius: 12,
        overflow: "hidden",
        background: "#1a1a1a",
        border: "1px solid #2a2a2a",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(245,158,11,0.2)"
          : "0 2px 8px rgba(0,0,0,0.2)",
        animation: `showcaseFadeUp 0.5s ease ${index * 0.06}s both`,
        breakInside: "avoid",
        marginBottom: 20,
      }}
    >
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3" }}>
        <img
          src={project.img}
          alt={project.title}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            transform: hovered ? "scale(1.08)" : "scale(1)",
            opacity: loaded ? 1 : 0,
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)",
        }} />
        {project.featured && (
          <div style={{
            position: "absolute", top: 12, left: 12,
            background: "linear-gradient(135deg, #F59E0B, #D97706)",
            color: "#000", fontSize: 10, fontWeight: 800,
            padding: "4px 10px", borderRadius: 20,
            letterSpacing: "0.08em", textTransform: "uppercase" as const,
          }}>
            Featured
          </div>
        )}
        {project.verified && (
          <div style={{
            position: "absolute", top: 12, right: 12,
            background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.4)",
            color: "#10B981", fontSize: 10, fontWeight: 700,
            padding: "4px 8px", borderRadius: 20,
            display: "flex", alignItems: "center", gap: 4,
          }}>
            <svg width="10" height="10" viewBox="0 0 20 20" fill="currentColor">
              <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
            </svg>
            Licensed
          </div>
        )}
        <div style={{ position: "absolute", bottom: 12, left: 12, right: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: "linear-gradient(135deg, #F59E0B, #92400E)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 9, fontWeight: 800, color: "#000", flexShrink: 0,
            }}>
              {project.tradieAvatar}
            </div>
            <span style={{
              color: "#fff", fontSize: 12, fontWeight: 600,
              textShadow: "0 1px 3px rgba(0,0,0,0.5)",
              whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {project.tradie}
            </span>
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 16px 16px" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: "#f5f5f5", margin: "0 0 6px", lineHeight: 1.3 }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: 12.5, color: "#888", margin: "0 0 12px",
          lineHeight: 1.5, display: "-webkit-box",
          WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const,
          overflow: "hidden",
        }}>
          {project.desc}
        </p>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderTop: "1px solid #2a2a2a", paddingTop: 10,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <StarRatingInline rating={project.rating} />
            <span style={{ fontSize: 12, color: "#ccc", fontWeight: 600 }}>{project.rating}</span>
            <span style={{ fontSize: 11, color: "#666" }}>({project.reviews})</span>
          </div>
          <span style={{ fontSize: 11, color: "#888", display: "flex", alignItems: "center", gap: 3 }}>
            <svg width="11" height="11" viewBox="0 0 20 20" fill="#888">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {project.location}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  if (!project) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#141414", borderRadius: 16,
          maxWidth: 700, width: "100%", maxHeight: "90vh",
          overflow: "auto", border: "1px solid #2a2a2a",
        }}
      >
        <div style={{ position: "relative" }}>
          <img src={project.img} alt="" style={{ width: "100%", height: 320, objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #141414 0%, transparent 60%)" }} />
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 16, right: 16,
              background: "rgba(0,0,0,0.6)", border: "none",
              color: "#fff", width: 36, height: 36, borderRadius: "50%",
              cursor: "pointer", fontSize: 18, display: "flex",
              alignItems: "center", justifyContent: "center",
              backdropFilter: "blur(4px)",
            }}
          >
            ×
          </button>
        </div>
        <div style={{ padding: "0 28px 28px", marginTop: -40, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: "50%",
              background: "linear-gradient(135deg, #F59E0B, #92400E)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 15, fontWeight: 800, color: "#000",
              border: "3px solid #141414",
            }}>
              {project.tradieAvatar}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#f5f5f5" }}>{project.tradie}</div>
              <div style={{ fontSize: 12, color: "#888", display: "flex", alignItems: "center", gap: 4 }}>
                <svg width="11" height="11" viewBox="0 0 20 20" fill="#888">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {project.location}
                {project.verified && <span style={{ color: "#10B981", marginLeft: 6 }}>✓ Licensed</span>}
              </div>
            </div>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: "#f5f5f5", margin: "0 0 12px" }}>
            {project.title}
          </h2>
          <p style={{ fontSize: 14, color: "#aaa", lineHeight: 1.7, margin: "0 0 20px" }}>
            {project.desc}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <StarRatingInline rating={project.rating} size={16} />
              <span style={{ fontSize: 14, fontWeight: 700, color: "#F59E0B" }}>{project.rating}</span>
              <span style={{ fontSize: 13, color: "#666" }}>({project.reviews} reviews)</span>
            </div>
            <span style={{
              fontSize: 12, background: "#2a2a2a",
              padding: "3px 10px", borderRadius: 12, color: "#aaa",
            }}>
              {project.price === "$" ? "Budget-Friendly" : project.price === "$$" ? "Mid-Range" : "Premium"}
            </span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{
              flex: 1, padding: "14px 20px",
              background: "linear-gradient(135deg, #F59E0B, #D97706)",
              border: "none", borderRadius: 10, color: "#000",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
            }}>
              Request a Quote
            </button>
            <button style={{
              padding: "14px 20px", background: "transparent",
              border: "1px solid #333", borderRadius: 10, color: "#ccc",
              fontSize: 14, fontWeight: 600, cursor: "pointer",
            }}>
              Save ♡
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState(""); const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = PROJECTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.tradie.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <section style={{ background: "#0e0e0e", padding: "64px 0" }}>
      <style>{`
        @keyframes showcaseFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .showcase-cat-btn { transition: all 0.25s ease; }
        .showcase-cat-btn:hover { background: #222 !important; }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        {/* Heading */}
        <div style={{ marginBottom: 32, textAlign: "center" }}>
          <div style={{
            fontSize: 11, color: "#F59E0B", fontWeight: 700,
            letterSpacing: "0.15em", textTransform: "uppercase" as const,
            marginBottom: 10,
          }}>
            Real Work. Real Results.
          </div>
          <h2 style={{
            fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800,
            color: "#f5f5f5", lineHeight: 1.2, marginBottom: 12,
          }}>
            Browse completed projects
          </h2>
          <p style={{ fontSize: 15, color: "#888", maxWidth: 480, margin: "0 auto" }}>
            See the quality of work from Australia&apos;s top tradies — filtered by trade.
          </p>
        </div>

        {/* Search */}
        <div style={{ maxWidth: 480, margin: "0 auto 28px" }}>
          <div style={{
            display: "flex", background: "#1a1a1a",
            borderRadius: 12, border: "1px solid #2a2a2a", overflow: "hidden",
          }}>
            <div style={{ display: "flex", alignItems: "center", padding: "0 16px", color: "#555" }}>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by trade, location, or project..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1, padding: "13px 0", background: "transparent",
                border: "none", outline: "none", color: "#f5f5f5", fontSize: 14,
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  padding: "0 14px", background: "transparent",
                  border: "none", color: "#555", cursor: "pointer", fontSize: 18,
                }}
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Category pills */}
        <div style={{
          display: "flex", gap: 8, overflowX: "auto" as const,
          paddingBottom: 8, marginBottom: 32, scrollbarWidth: "none" as const,
        }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="showcase-cat-btn"
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "9px 16px", borderRadius: 50,
                background: activeCategory === cat.id
                  ? "linear-gradient(135deg, #F59E0B, #D97706)"
                  : "#1a1a1a",
                color: activeCategory === cat.id ? "#000" : "#999",
                border: activeCategory === cat.id ? "none" : "1px solid #2a2a2a",
                fontSize: 12.5,
                fontWeight: activeCategory === cat.id ? 700 : 500,
                cursor: "pointer", whiteSpace: "nowrap" as const, flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 14 }}>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Result count */}
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 3, height: 18, borderRadius: 2,
            background: "linear-gradient(to bottom, #F59E0B, #92400E)", flexShrink: 0,
          }} />
          <span style={{ fontSize: 16, fontWeight: 700, color: "#f5f5f5" }}>
            {activeCategory === "all"
              ? "All Projects"
              : CATEGORIES.find((c) => c.id === activeCategory)?.label}
          </span>
          <span style={{ fontSize: 12, color: "#555" }}>
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 16, color: "#666", fontWeight: 600 }}>No projects found</div>
            <div style={{ fontSize: 13, color: "#444", marginTop: 6 }}>
              Try adjusting your search or category filter
            </div>
          </div>
        ) : (
          <div style={{ columnCount: 3, columnGap: 20, columnWidth: "min(100%, 280px)" }}>
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} onClick={setSelectedProject} index={i} />
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
