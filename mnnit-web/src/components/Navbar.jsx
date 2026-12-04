import React, { useState, useRef, useCallback, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import navigationData from "../data/navigation.js";
import ChaosDeptDropdown from './ChaosDeptDropdown.jsx';

const STYLE = `
  @keyframes dd-wobble {
    0%   { transform: skewX(0deg)  skewY(0deg)  rotate(0deg);   }
    15%  { transform: skewX(-4deg) skewY(2deg)  rotate(-1deg);  }
    30%  { transform: skewX(3deg)  skewY(-3deg) rotate(1.5deg); }
    50%  { transform: skewX(-2deg) skewY(1deg)  rotate(-0.5deg);}
    70%  { transform: skewX(4deg)  skewY(-2deg) rotate(1deg);   }
    85%  { transform: skewX(-3deg) skewY(3deg)  rotate(-1.5deg);}
    100% { transform: skewX(0deg)  skewY(0deg)  rotate(0deg);   }
  }
  @keyframes dd-flash {
    0%,100% { background: #fff; }
    20%  { background: #ffe0e0; }
    40%  { background: #e0ffe0; }
    60%  { background: #e0e0ff; }
    80%  { background: #ffffe0; }
  }
  @keyframes dd-item-drift {
    0%,100% { transform: translateX(0px); }
    33%  { transform: translateX(6px); }
    66%  { transform: translateX(-4px); }
  }
  @keyframes dd-border-spin {
    0%   { border-color: #c00; }
    16%  { border-color: #ff6600; }
    33%  { border-color: #ffff00; }
    50%  { border-color: #00cc00; }
    66%  { border-color: #0000ff; }
    83%  { border-color: #9900cc; }
    100% { border-color: #c00; }
  }
  @keyframes thumb-pulse {
    0%,100% { background: #c00; width: 6px; }
    25%     { background: #ff0; width: 14px; }
    50%     { background: #0f0; width: 4px; }
    75%     { background: #f0f; width: 10px; }
  }
`;
if (!document.getElementById("dd-ugly-style")) {
  const tag = document.createElement("style");
  tag.id = "dd-ugly-style";
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

const UGLY_FONTS = [
  "Comic Sans MS, cursive",
  "Impact, fantasy",
  "Courier New, monospace",
  "Papyrus, fantasy",
  "Arial Black, sans-serif",
  "Times New Roman, serif",
  "Trebuchet MS, sans-serif",
];
const UGLY_SIZES = [11, 16, 22, 10, 18, 14, 25, 9, 20];
const MAX_H = Math.round(window.innerHeight * 0.55);

/* ── Annoying custom scrollbar ───────────────────────────────
   - Wraps the content in overflow:hidden
   - Draws a custom track + thumb on the right
   - Scroll wheel moves content by a tiny painful step
   - Every ~2s the thumb randomly jumps to a new position
   - Clicking the track scrolls the WRONG direction
─────────────────────────────────────────────────────────── */
function AnnoyingScroller({ children }) {
  const contentRef  = useRef(null);
  const thumbRef    = useRef(null);
  const scrollTop   = useRef(0);
  const dragging    = useRef(false);
  const dragStartY  = useRef(0);
  const dragStartST = useRef(0);
  const TRACK_W     = 18;
  const THUMB_MIN_H = 20;

  /* Compute thumb geometry from current scroll state */
  const updateThumb = useCallback(() => {
    const el = contentRef.current;
    const th = thumbRef.current;
    if (!el || !th) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) { th.style.display = "none"; return; }
    th.style.display = "block";
    const trackH   = el.clientHeight;
    const ratio    = el.clientHeight / el.scrollHeight;
    const thumbH   = Math.max(THUMB_MIN_H, Math.round(trackH * ratio));
    const thumbTop = Math.round((scrollTop.current / scrollable) * (trackH - thumbH));
    th.style.height = thumbH + "px";
    th.style.top    = thumbTop + "px";
  }, []);

  const setScroll = useCallback((val) => {
    const el = contentRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    scrollTop.current = Math.max(0, Math.min(max, val));
    el.scrollTop = scrollTop.current;
    updateThumb();
  }, [updateThumb]);

  /* Painful wheel: only 18px per tick */
  const onWheel = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setScroll(scrollTop.current + (e.deltaY > 0 ? 18 : -18));
  }, [setScroll]);

  /* Click on track: scroll the WRONG way */
  const onTrackClick = useCallback((e) => {
    if (e.target === thumbRef.current) return;
    const el = contentRef.current;
    if (!el) return;
    const rect  = e.currentTarget.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const mid    = el.clientHeight / 2;
    // Clicked above middle? scroll DOWN. Below? scroll UP. Wrong direction!
    setScroll(scrollTop.current + (clickY < mid ? 120 : -120));
  }, [setScroll]);

  /* Drag the thumb */
  const onThumbMouseDown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dragging.current    = true;
    dragStartY.current  = e.clientY;
    dragStartST.current = scrollTop.current;
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const el = contentRef.current;
      if (!el) return;
      const dy       = e.clientY - dragStartY.current;
      const scrollable = el.scrollHeight - el.clientHeight;
      const trackH   = el.clientHeight;
      const ratio    = scrollable / (trackH - THUMB_MIN_H);
      setScroll(dragStartST.current + dy * ratio);
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [setScroll]);

  /* Random thumb jump every 1.8–3s */
  useEffect(() => {
    let t;
    const schedule = () => {
      t = setTimeout(() => {
        const el = contentRef.current;
        if (!el) return schedule();
        const max = el.scrollHeight - el.clientHeight;
        if (max > 0) setScroll(Math.random() * max);
        schedule();
      }, 1800 + Math.random() * 1200);
    };
    schedule();
    return () => clearTimeout(t);
  }, [setScroll]);

  /* Keep thumb in sync when content changes */
  useEffect(() => { updateThumb(); });

  return (
    <div style={{ position: "relative", display: "flex" }}>
      {/* Scrollable content area — no native scrollbar */}
      <div
        ref={contentRef}
        onWheel={onWheel}
        style={{
          flex: 1,
          maxHeight: MAX_H,
          overflowY: "hidden",
          overflowX: "hidden",
        }}
      >
        {children}
      </div>

      {/* Custom track */}
      <div
        onClick={onTrackClick}
        style={{
          width: TRACK_W,
          flexShrink: 0,
          background: "repeating-linear-gradient(45deg,#eee,#eee 2px,#fff 2px,#fff 6px)",
          position: "relative",
          cursor: "pointer",
          borderLeft: "1px solid #ccc",
        }}
      >
        {/* Custom thumb */}
        <div
          ref={thumbRef}
          onMouseDown={onThumbMouseDown}
          style={{
            position: "absolute",
            left: "2px",
            width: "6px",
            borderRadius: "3px",
            cursor: "grab",
            animation: "thumb-pulse 0.9s infinite steps(1)",
            transition: "top 0.4s cubic-bezier(.68,-0.55,.27,1.55)",
          }}
        />
        {/* Fake ▲ / ▼ buttons that do nothing useful */}
        <div style={{ position:"absolute", bottom:16, left:0, width:TRACK_W, textAlign:"center", fontSize:9, color:"#aaa", cursor:"pointer", lineHeight:"16px" }}
          onClick={e => { e.stopPropagation(); setScroll(scrollTop.current - 999); }}>▲</div>
        <div style={{ position:"absolute", bottom:0, left:0, width:TRACK_W, textAlign:"center", fontSize:9, color:"#aaa", cursor:"pointer", lineHeight:"16px" }}
          onClick={e => { e.stopPropagation(); setScroll(scrollTop.current + 999); }}>▼</div>
      </div>
    </div>
  );
}

function AnnoyingDropdown({ items, onClose, align }) {
  const posStyle = align === "right"
    ? { right: 0, left: "auto" }
    : { left: 0,  right: "auto" };

  return (
    <div
      style={{
        position: "absolute", top: "100%", ...posStyle,
        width: 520, maxWidth: "calc(100vw - 16px)",
        background: "#fff", zIndex: 2000,
        animation: "dd-wobble 1.8s infinite ease-in-out, dd-flash 2.5s infinite linear, dd-border-spin 0.8s infinite linear",
        border: "4px solid #c00",
        boxShadow: "6px 6px 0 #ff0, -6px -6px 0 #f0f, 6px -6px 0 #0ff, -6px 6px 0 #0f0",
        transformOrigin: "top left",
        userSelect: "none",
      }}
    >
      <div style={{
        textAlign: "center", fontFamily: "Comic Sans MS, cursive",
        fontSize: 11, color: "#888", fontStyle: "italic",
        padding: "4px 0 6px", borderBottom: "3px dotted #c00",
      }}>
        ~~~ please choose wisely ~~~
      </div>

      <AnnoyingScroller>
        <div style={{ padding: "4px 0" }}>
          {items.map((item, i) => (
            <Link
              key={item.path + i}
              to={item.path}
              onClick={onClose}
              style={{
                display: "block",
                padding: `${4 + (i % 3) * 6}px ${8 + (i % 4) * 10}px`,
                fontFamily: UGLY_FONTS[i % UGLY_FONTS.length],
                fontSize: UGLY_SIZES[i % UGLY_SIZES.length],
                color: ["#c00","#003580","#e67e22","#9900cc","#007700","#cc6600"][i % 6],
                textDecoration: i % 3 === 0 ? "underline" : i % 3 === 1 ? "line-through" : "none",
                fontWeight: i % 2 === 0 ? "bold" : "normal",
                fontStyle: i % 4 === 3 ? "italic" : "normal",
                borderBottom: `${1 + (i % 3)}px ${["solid","dashed","dotted"][i%3]} ${["#ccc","#f00","#00f","#0f0"][i%4]}`,
                background: "transparent",
                animation: `dd-item-drift ${1.2 + (i % 4) * 0.3}s infinite ease-in-out`,
                animationDelay: `${i * 0.08}s`,
                letterSpacing: i % 5 === 0 ? "0.2em" : "normal",
                textTransform: ["none","uppercase","lowercase","capitalize"][i % 4],
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = ["#ff0","#f0f","#0ff","#0f0","#f80","#80f"][i % 6];
                e.currentTarget.style.color = "#000";
                e.currentTarget.style.fontSize = "24px";
                e.currentTarget.style.paddingLeft = "40px";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = ["#c00","#003580","#e67e22","#9900cc","#007700","#cc6600"][i % 6];
                e.currentTarget.style.fontSize = UGLY_SIZES[i % UGLY_SIZES.length] + "px";
                e.currentTarget.style.paddingLeft = (8 + (i % 4) * 10) + "px";
              }}
            >
              {i % 7 === 0 ? "★ " : i % 5 === 0 ? "⚠ " : i % 3 === 0 ? "» " : ""}{item.label}
            </Link>
          ))}
        </div>
      </AnnoyingScroller>
    </div>
  );
}

function flattenChildren(children, depth = 0) {
  if (!children) return [];
  const result = [];
  for (const c of children) {
    result.push({ label: (depth > 0 ? "↳ " : "") + c.label, path: c.path });
    if (c.children) result.push(...flattenChildren(c.children, depth + 1));
  }
  return result;
}

const NavItem = ({ item }) => {
  const [open, setOpen]   = useState(false);
  const [align, setAlign] = useState("left");
  const containerRef      = useRef(null);
  const location          = useLocation();
  const flatItems         = flattenChildren(item.children);

  const isActive = item.path === "/"
    ? location.pathname === "/"
    : location.pathname === item.path || location.pathname.startsWith(item.path + "/");

  const handleMouseEnter = useCallback(() => {
    if (!flatItems.length) return;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setAlign(window.innerWidth - rect.left >= 520 ? "left" : "right");
    }
    setOpen(true);
  }, [flatItems.length]);

  return (
    <div
      ref={containerRef}
      className="nav-item"
      style={{ position: "relative" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setOpen(false)}
    >
      <Link to={item.path} className={`nav-link${isActive ? " active" : ""}`}>
        {item.label}
        {flatItems.length > 0 && <span style={{ fontSize: "8px", marginLeft: "4px", verticalAlign: "middle" }}>▼</span>}
      </Link>
      {open && flatItems.length > 0 && (
        item.label === 'Department'
          ? <ChaosDeptDropdown />
          : <AnnoyingDropdown items={flatItems} onClose={() => setOpen(false)} align={align} />
      )}
    </div>
  );
};

const Navbar = () => (
  <nav className="main-nav" role="navigation" aria-label="Main Navigation">
    <div className="mnnit-container">
      <div className="nav-inner">
        {navigationData.map(item => <NavItem key={item.path} item={item} />)}
      </div>
    </div>
  </nav>
);

export default Navbar;
