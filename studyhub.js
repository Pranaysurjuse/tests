/**
 * AKIVA MIDNIGHT SUITE — Shared Sidebar Component
 * Synced 1:1 with dashboard.html (8 Animal Themes, Live Desk, Sticky Streak, 5 Widget Drawers & /api/state)
 */
(function() {
  'use strict';
  function mountAkivaSuite() {
    if (document.querySelector('.akiva-dock-wrapper')) return;
    if (!document.body) return;

    if (!document.getElementById('midnight-rail-css')) {
      var st = document.createElement('style');
      st.id = 'midnight-rail-css';
      st.textContent = "\n\n        /* 8 AUDITED COMPLEMENTARY MATERIAL ANIMAL THEMES */\n  :root, [data-theme=\"mon\"] {\n    /* 1. \ud83d\udc3a WOLF \u2014 Frost Steel & Ember (Cool Ice-Blue \u2194 Molten Ember) */\n    --theme-id: \"mon\";\n    --btn-radius: 9px;\n    --theme-name: \"\ud83d\udc3a WOLF \u2022 FROST STEEL & EMBER\";\n    --bg-base: #080C12;\n    --bg-recessed: #0E141D;\n    --bg-surface: #0E141D;\n    --bg-elevated: #151E2B;\n    --bg-mesh: radial-gradient(circle at 12% 10%, rgba(255, 90, 44, 0.14) 0%, transparent 45%), radial-gradient(circle at 88% 85%, rgba(125, 211, 252, 0.10) 0%, transparent 45%);\n    --bg-card: linear-gradient(145deg, #151E2B 0%, #101722 100%);\n    --bg-card-hover: linear-gradient(145deg, #1C2738 0%, #151E2B 100%);\n    --border: rgba(203, 213, 225, 0.14);\n    --border-strong: rgba(255, 90, 44, 0.45);\n    --accent: #FF5A2C;\n    --accent-grad: linear-gradient(135deg, #FF5A2C 0%, #EA384C 100%);\n    --accent-glow: rgba(255, 90, 44, 0.35);\n    --accent-dim: rgba(255, 90, 44, 0.14);\n    --accent-text: #F1F5F9;\n    --secondary: #CBD5E1;\n    --complement: #7DD3FC;\n    --complement-dim: rgba(125, 211, 252, 0.14);\n    --complement-border: rgba(125, 211, 252, 0.35);\n    --signal: #7DD3FC;\n    --flame: #FF5A2C;\n    --text-primary: #F1F5F9;\n    --text-muted: #8B9BB0;\n    --text-sub: #5B6B80;\n  }\n\n  [data-theme=\"tue\"] {\n    /* 2. \ud83e\udd88 SHARK \u2014 Pelagic Steel & Sonar (Aqua Mint \u2194 Reef Coral) */\n    --theme-id: \"tue\";\n    --btn-radius: 13px;\n    --theme-name: \"\ud83e\udd88 SHARK \u2022 PELAGIC STEEL & SONAR\";\n    --bg-base: #070D11;\n    --bg-recessed: #0B151B;\n    --bg-surface: #0B151B;\n    --bg-elevated: #101F28;\n    --bg-mesh: radial-gradient(circle at 12% 10%, rgba(0, 216, 180, 0.14) 0%, transparent 46%), radial-gradient(circle at 88% 85%, rgba(251, 113, 133, 0.10) 0%, transparent 46%);\n    --bg-card: linear-gradient(145deg, #101F28 0%, #0C171E 100%);\n    --bg-card-hover: linear-gradient(145deg, #152834 0%, #101F28 100%);\n    --border: rgba(186, 230, 253, 0.15);\n    --border-strong: rgba(0, 216, 180, 0.45);\n    --accent: #00D8B4;\n    --accent-grad: linear-gradient(135deg, #00D8B4 0%, #0EA5E9 100%);\n    --accent-glow: rgba(0, 216, 180, 0.35);\n    --accent-dim: rgba(0, 216, 180, 0.14);\n    --accent-text: #032229;\n    --secondary: #BAE6FD;\n    --complement: #FB7185;\n    --complement-dim: rgba(251, 113, 133, 0.14);\n    --complement-border: rgba(251, 113, 133, 0.38);\n    --signal: #FB7185;\n    --flame: #FB7185;\n    --text-primary: #ECFEFF;\n    --text-muted: #7EA1B2;\n    --text-sub: #4F6E7E;\n  }\n\n  [data-theme=\"wed\"] {\n    /* 3. \ud83e\udd89 OWL \u2014 Nocturne Library (Velvet Violet \u2194 Antique Brass) */\n    --theme-id: \"wed\";\n    --btn-radius: 14px;\n    --theme-name: \"\ud83e\udd89 OWL \u2022 NOCTURNE LIBRARY\";\n    --bg-base: #0B0914;\n    --bg-recessed: #110E1F;\n    --bg-surface: #110E1F;\n    --bg-elevated: #19152D;\n    --bg-mesh: radial-gradient(circle at 14% 12%, rgba(139, 92, 246, 0.16) 0%, transparent 46%), radial-gradient(circle at 86% 84%, rgba(212, 163, 89, 0.11) 0%, transparent 45%);\n    --bg-card: linear-gradient(145deg, #19152D 0%, #131023 100%);\n    --bg-card-hover: linear-gradient(145deg, #211C3B 0%, #19152D 100%);\n    --border: rgba(221, 214, 254, 0.15);\n    --border-strong: rgba(139, 92, 246, 0.5);\n    --accent: #8B5CF6;\n    --accent-grad: linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%);\n    --accent-glow: rgba(139, 92, 246, 0.38);\n    --accent-dim: rgba(139, 92, 246, 0.15);\n    --accent-text: #F3EEFF;\n    --secondary: #DDD6FE;\n    --complement: #D4A359;\n    --complement-dim: rgba(212, 163, 89, 0.14);\n    --complement-border: rgba(212, 163, 89, 0.38);\n    --signal: #D4A359;\n    --flame: #D4A359;\n    --text-primary: #F3EEFF;\n    --text-muted: #9F94BD;\n    --text-sub: #665C82;\n  }\n\n  [data-theme=\"thu\"] {\n    /* 4. \ud83d\udc09 VIPER \u2014 Jade Canopy & Copper (Emerald Jade \u2194 Venom Copper) */\n    --theme-id: \"thu\";\n    --btn-radius: 12px;\n    --theme-name: \"\ud83d\udc09 VIPER \u2022 JADE CANOPY & COPPER\";\n    --bg-base: #060D09;\n    --bg-recessed: #0A150E;\n    --bg-surface: #0A150E;\n    --bg-elevated: #112117;\n    --bg-mesh: radial-gradient(circle at 14% 14%, rgba(16, 185, 129, 0.15) 0%, transparent 46%), radial-gradient(circle at 86% 84%, rgba(232, 121, 84, 0.10) 0%, transparent 45%);\n    --bg-card: linear-gradient(145deg, #112117 0%, #0C1810 100%);\n    --bg-card-hover: linear-gradient(145deg, #162B1E 0%, #112117 100%);\n    --border: rgba(226, 221, 208, 0.15);\n    --border-strong: rgba(16, 185, 129, 0.48);\n    --accent: #10B981;\n    --accent-grad: linear-gradient(135deg, #10B981 0%, #34D399 100%);\n    --accent-glow: rgba(16, 185, 129, 0.35);\n    --accent-dim: rgba(16, 185, 129, 0.14);\n    --accent-text: #022C22;\n    --secondary: #E2DDD0;\n    --complement: #E87954;\n    --complement-dim: rgba(232, 121, 84, 0.14);\n    --complement-border: rgba(232, 121, 84, 0.38);\n    --signal: #E87954;\n    --flame: #E87954;\n    --text-primary: #F0F7F2;\n    --text-muted: #86A391;\n    --text-sub: #53705E;\n  }\n\n  [data-theme=\"fri\"] {\n    /* 5. \ud83e\udd81 LION \u2014 Sovereign Gold & Sapphire (Burnished Gold \u2194 Royal Sapphire) */\n    --theme-id: \"fri\";\n    --btn-radius: 10px;\n    --theme-name: \"\ud83e\udd81 LION \u2022 SOVEREIGN GOLD & SAPPHIRE\";\n    --bg-base: #0D0C0B;\n    --bg-recessed: #141210;\n    --bg-surface: #141210;\n    --bg-elevated: #1D1A17;\n    --bg-mesh: radial-gradient(circle at 15% 15%, rgba(229, 169, 60, 0.15) 0%, transparent 46%), radial-gradient(circle at 85% 82%, rgba(96, 165, 250, 0.10) 0%, transparent 45%);\n    --bg-card: linear-gradient(145deg, #1D1A17 0%, #161411 100%);\n    --bg-card-hover: linear-gradient(145deg, #26221E 0%, #1D1A17 100%);\n    --border: rgba(234, 224, 204, 0.15);\n    --border-strong: rgba(229, 169, 60, 0.5);\n    --accent: #E5A93C;\n    --accent-grad: linear-gradient(135deg, #E5A93C 0%, #C87D1E 100%);\n    --accent-glow: rgba(229, 169, 60, 0.36);\n    --accent-dim: rgba(229, 169, 60, 0.14);\n    --accent-text: #1A1204;\n    --secondary: #EAE0CC;\n    --complement: #60A5FA;\n    --complement-dim: rgba(96, 165, 250, 0.14);\n    --complement-border: rgba(96, 165, 250, 0.38);\n    --signal: #60A5FA;\n    --flame: #E5A93C;\n    --text-primary: #FAF5EB;\n    --text-muted: #A19686;\n    --text-sub: #6E6559;\n  }\n\n  [data-theme=\"sat\"] {\n    /* 6. \ud83e\udd85 HAWK \u2014 Stealth Telemetry (Laser Crimson \u2194 Tactical Mint) */\n    --theme-id: \"sat\";\n    --btn-radius: 7px;\n    --theme-name: \"\ud83e\udd85 HAWK \u2022 STEALTH TELEMETRY\";\n    --bg-base: #0B0C0F;\n    --bg-recessed: #121318;\n    --bg-surface: #121318;\n    --bg-elevated: #1A1C23;\n    --bg-mesh: radial-gradient(circle at 15% 15%, rgba(225, 29, 72, 0.15) 0%, transparent 46%), radial-gradient(circle at 85% 82%, rgba(45, 212, 191, 0.10) 0%, transparent 45%);\n    --bg-card: linear-gradient(145deg, #1A1C23 0%, #14151B 100%);\n    --bg-card-hover: linear-gradient(145deg, #232630 0%, #1A1C23 100%);\n    --border: rgba(212, 212, 216, 0.14);\n    --border-strong: rgba(225, 29, 72, 0.5);\n    --accent: #E11D48;\n    --accent-grad: linear-gradient(135deg, #E11D48 0%, #BE123C 100%);\n    --accent-glow: rgba(225, 29, 72, 0.38);\n    --accent-dim: rgba(225, 29, 72, 0.14);\n    --accent-text: #F4F4F5;\n    --secondary: #D4D4D8;\n    --complement: #2DD4BF;\n    --complement-dim: rgba(45, 212, 191, 0.14);\n    --complement-border: rgba(45, 212, 191, 0.38);\n    --signal: #2DD4BF;\n    --flame: #E11D48;\n    --text-primary: #F4F4F5;\n    --text-muted: #90929E;\n    --text-sub: #5E606D;\n  }\n\n  [data-theme=\"sun\"] {\n    /* 7. \ud83d\udc0b WHALE \u2014 Abyssal Moonlight (Deep Obsidian Slate \u2194 Lantern Pearl) */\n    --theme-id: \"sun\";\n    --btn-radius: 16px;\n    --theme-name: \"\ud83d\udc0b WHALE \u2022 ABYSSAL MOONLIGHT\";\n    --bg-base: #07090E;\n    --bg-recessed: #0D111A;\n    --bg-surface: #0D111A;\n    --bg-elevated: #141B29;\n    --bg-mesh: radial-gradient(circle at 15% 15%, rgba(96, 165, 250, 0.11) 0%, transparent 44%), radial-gradient(circle at 85% 82%, rgba(251, 191, 36, 0.10) 0%, transparent 46%);\n    --bg-card: linear-gradient(145deg, #141B29 0%, #0F141F 100%);\n    --bg-card-hover: linear-gradient(145deg, #1B2436 0%, #141B29 100%);\n    --border: rgba(203, 213, 225, 0.14);\n    --border-strong: rgba(96, 165, 250, 0.45);\n    --accent: #60A5FA;\n    --accent-grad: linear-gradient(135deg, #38BDF8 0%, #60A5FA 100%);\n    --accent-glow: rgba(96, 165, 250, 0.32);\n    --accent-dim: rgba(96, 165, 250, 0.14);\n    --accent-text: #061224;\n    --secondary: #E2E8F0;\n    --complement: #FBBF24;\n    --complement-dim: rgba(251, 191, 36, 0.14);\n    --complement-border: rgba(251, 191, 36, 0.38);\n    --signal: #FBBF24;\n    --flame: #FBBF24;\n    --text-primary: #F1F5F9;\n    --text-muted: #94A3B8;\n    --text-sub: #64748B;\n  }\n\n  [data-theme=\"fox\"] {\n    /* 8. \ud83e\udd8a FOX \u2014 Kyoto Cedar & Moss (Terracotta \u2194 Pine Sage) */\n    --theme-id: \"fox\";\n    --btn-radius: 12px;\n    --theme-name: \"\ud83e\udd8a FOX \u2022 KYOTO CEDAR & MOSS\";\n    --bg-base: #100C0A;\n    --bg-recessed: #17110E;\n    --bg-surface: #17110E;\n    --bg-elevated: #221914;\n    --bg-mesh: radial-gradient(circle at 15% 15%, rgba(232, 106, 51, 0.16) 0%, transparent 46%), radial-gradient(circle at 85% 82%, rgba(78, 159, 118, 0.12) 0%, transparent 46%);\n    --bg-card: linear-gradient(145deg, #221914 0%, #1A130F 100%);\n    --bg-card-hover: linear-gradient(145deg, #2C2019 0%, #221914 100%);\n    --border: rgba(230, 213, 195, 0.15);\n    --border-strong: rgba(232, 106, 51, 0.5);\n    --accent: #E86A33;\n    --accent-grad: linear-gradient(135deg, #E86A33 0%, #D97706 100%);\n    --accent-glow: rgba(232, 106, 51, 0.38);\n    --accent-dim: rgba(232, 106, 51, 0.15);\n    --accent-text: #F5EBE0;\n    --secondary: #E6D5C3;\n    --complement: #4E9F76;\n    --complement-dim: rgba(78, 159, 118, 0.15);\n    --complement-border: rgba(78, 159, 118, 0.4);\n    --signal: #4E9F76;\n    --flame: #E86A33;\n    --text-primary: #F5EBE0;\n    --text-muted: #A89688;\n    --text-sub: #706055;\n  }\n\n  \n\n  /* ========================================================= */\n  /* AKIVA MIDNIGHT SUITE: DOCK & 3 SEPARATE WIDGET DRAWERS   */\n  /* ========================================================= */\n  .akiva-dock-wrapper {\n    position: fixed;\n    left: 14px;\n    top: 14px;\n    bottom: 14px;\n    display: flex;\n    align-items: flex-start;\n    z-index: 9999;\n    user-select: none;\n    -webkit-font-smoothing: antialiased;\n    pointer-events: none;\n  }\n  .akiva-dock-wrapper * {\n    box-sizing: border-box;\n    pointer-events: auto;\n  }\n\n  /* 58px SLIM ICON DOCK */\n  .d1-rail {\n    width: 58px;\n    height: calc(100vh - 28px);\n    min-height: 410px;\n    max-height: calc(100vh - 28px);\n    background: var(--bg-mesh), var(--bg-recessed);\n    border: 1px solid var(--border);\n    border-radius: 20px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    padding: 14px 0 18px;\n    gap: 10px;\n    box-shadow: 0 15px 40px rgba(0,0,0,0.7);\n    flex-shrink: 0;\n    transition: all 0.3s ease;\n    position: relative;\n    overflow: hidden;\n  }\n  .d1-rail > * {\n    position: relative;\n    z-index: 2;\n  }\n  .d1-rail::before, .d1-rail::after {\n    content: '';\n    position: absolute;\n    inset: 0;\n    pointer-events: none;\n    z-index: 1;\n    border-radius: inherit;\n  }\n  .d1-avatar {\n    width: 40px;\n    height: 40px;\n    border-radius: 13px;\n    background: var(--accent);\n    color: var(--accent-text);\n    display: grid;\n    place-items: center;\n    font-weight: 800;\n    font-size: 16px;\n    margin-bottom: 4px;\n    cursor: pointer;\n    box-shadow: 0 0 14px var(--accent-glow);\n    position: relative;\n    transition: transform 0.2s;\n  }\n  .d1-avatar:hover { transform: scale(1.05); }\n  .d1-avatar-badge {\n    position: absolute;\n    bottom: -3px;\n    right: -3px;\n    background: #090e18;\n    color: var(--accent);\n    font-size: 8.5px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n    border-radius: 999px;\n    padding: 1px 4px;\n    border: 1px solid var(--border);\n  }\n\n  .d1-btn {\n    width: 40px;\n    height: 40px;\n    border-radius: var(--btn-radius, 13px);\n    background: transparent;\n    border: 1px solid transparent;\n    color: var(--text-muted);\n    cursor: pointer;\n    display: grid;\n    place-items: center;\n    transition: all 0.2s;\n    font-size: 17px;\n    position: relative;\n  }\n  .d1-btn:hover {\n    background: rgba(255, 255, 255, 0.06);\n    color: var(--text-primary);\n  }\n  .d1-btn.active {\n    background: var(--accent-dim);\n    border-color: var(--border-strong);\n    color: var(--accent);\n    box-shadow: 0 0 14px var(--accent-glow);\n  }\n  .d1-btn-badge {\n    position: absolute;\n    top: 5px;\n    right: 5px;\n    min-width: 14px;\n    height: 14px;\n    border-radius: 999px;\n    background: var(--accent);\n    color: var(--accent-text);\n    font-size: 8.5px;\n    font-weight: 800;\n    display: grid;\n    place-items: center;\n    padding: 0 2px;\n  }\n\n  .d1-rail-bottom {\n    margin-top: auto;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 12px;\n  }\n  .d1-day-indicator {\n    font-size: 9px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 800;\n    color: var(--accent);\n    background: var(--accent-dim);\n    border: 1px solid var(--border);\n    padding: 2px 5px;\n    border-radius: 6px;\n    cursor: pointer;\n    text-transform: uppercase;\n  }\n  .d1-bottom-flame {\n    color: var(--flame);\n    cursor: pointer;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    transition: transform 0.2s;\n  }\n  .d1-bottom-flame:hover { transform: scale(1.1); }\n  .d1-flame-txt {\n    font-size: 9.5px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 800;\n    color: var(--flame);\n  }\n\n  /* 3 SEPARATE WIDGET DRAWERS (Width: 330px each) */\n  .akiva-drawer {\n    width: 335px;\n    height: calc(100vh - 28px);\n    margin-left: 10px;\n    background: #090e18;\n    background: var(--bg-mesh), linear-gradient(180deg, var(--bg-recessed) 0%, var(--bg-base) 100%);\n    border: 1px solid var(--border-strong);\n    border-radius: 20px;\n    padding: 16px;\n    display: none;\n    flex-direction: column;\n    gap: 14px;\n    box-shadow: 0 20px 50px rgba(0,0,0,0.85);\n    overflow: hidden;\n    position: relative;\n    transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n    animation: drawerSlideIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n  }\n  .akiva-drawer.expanded, .hub-drawer.expanded {\n    width: 520px;\n  }\n  @keyframes drawerSlideIn {\n    from { opacity: 0; transform: translateX(-12px); }\n    to { opacity: 1; transform: translateX(0); }\n  }\n\n  /* DRAWER HEADER (Shared clean HUD) */\n  .drawer-hud {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding-bottom: 10px;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.06);\n  }\n  .drawer-hud-title {\n    font-size: 11px;\n    font-weight: 800;\n    letter-spacing: 0.06em;\n    color: var(--text-muted);\n    text-transform: uppercase;\n    display: flex;\n    align-items: center;\n    gap: 6px;\n  }\n  .drawer-hud-close {\n    width: 22px;\n    height: 22px;\n    border-radius: 7px;\n    border: none;\n    background: rgba(255, 255, 255, 0.04);\n    color: var(--text-muted);\n    cursor: pointer;\n    font-size: 13px;\n    display: grid;\n    place-items: center;\n    transition: all 0.15s;\n  }\n  .drawer-hud-close:hover {\n    background: rgba(255, 255, 255, 0.1);\n    color: #fff;\n  }\n\n  .drawer-scroll-body {\n    flex: 1;\n    overflow-y: auto;\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n    padding-right: 2px;\n    min-height: 0;\n  }\n  .drawer-scroll-body::-webkit-scrollbar { width: 4px; }\n  .drawer-scroll-body::-webkit-scrollbar-thumb {\n    background: rgba(255, 255, 255, 0.1);\n    border-radius: 999px;\n  }\n\n  /* --------------------------------------------------------- */\n  /* WIDGET 1: \ud83d\udccb TODAY'S TASKS (Akiva Reference Aesthetics)  */\n  /* --------------------------------------------------------- */\n  .progress-card {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 16px;\n    padding: 14px;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n  }\n  .progress-card-top {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .progress-h {\n    font-size: 14px;\n    font-weight: 800;\n    color: var(--text-primary);\n  }\n  .progress-sub {\n    font-size: 11px;\n    color: var(--text-muted);\n  }\n  .progress-stats-row {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n  }\n  .progress-ring-box {\n    position: relative;\n    width: 52px;\n    height: 52px;\n    flex-shrink: 0;\n  }\n  .progress-ring-svg {\n    width: 52px;\n    height: 52px;\n    transform: rotate(-90deg);\n  }\n  .ring-pct-txt {\n    position: absolute;\n    inset: 0;\n    display: grid;\n    place-items: center;\n    font-size: 12px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n    color: var(--text-primary);\n  }\n  .pill-stats-grid {\n    flex: 1;\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 6px;\n  }\n  .stat-pill {\n    padding: 6px 8px;\n    border-radius: 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n  }\n  .stat-pill.planned {\n    background: rgba(59, 130, 246, 0.12);\n    border: 1px solid rgba(59, 130, 246, 0.25);\n  }\n  .stat-pill.completed {\n    background: rgba(16, 185, 129, 0.12);\n    border: 1px solid rgba(16, 185, 129, 0.25);\n  }\n  .stat-pill-num {\n    font-size: 14px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n  }\n  .stat-pill.planned .stat-pill-num { color: #60a5fa; }\n  .stat-pill.completed .stat-pill-num { color: #34d399; }\n  .stat-pill-lbl {\n    font-size: 9.5px;\n    font-weight: 600;\n    color: var(--text-muted);\n    text-transform: uppercase;\n  }\n\n  /* Sub-tabs / Filters */\n  .task-filter-bar {\n    display: flex;\n    gap: 6px;\n    padding: 2px;\n    background: rgba(255, 255, 255, 0.02);\n    border-radius: 10px;\n  }\n  .task-sub-btn {\n    flex: 1;\n    padding: 6px 0;\n    font-size: 11px;\n    font-weight: 600;\n    border-radius: 8px;\n    border: 1px solid transparent;\n    background: transparent;\n    color: var(--text-muted);\n    cursor: pointer;\n    transition: all 0.15s;\n    text-align: center;\n  }\n  .task-sub-btn.active {\n    background: var(--bg-card);\n    border-color: var(--border);\n    color: var(--accent);\n    font-weight: 700;\n  }\n\n  /* Subject chip filter row */\n  .subj-filter-row {\n    display: flex;\n    gap: 4px;\n    overflow-x: auto;\n    padding-bottom: 2px;\n  }\n  .subj-chip {\n    font-size: 10px;\n    font-weight: 700;\n    padding: 2px 7px;\n    border-radius: 6px;\n    background: rgba(255, 255, 255, 0.03);\n    border: 1px solid rgba(255, 255, 255, 0.06);\n    color: var(--text-muted);\n    cursor: pointer;\n    white-space: nowrap;\n    transition: all 0.15s;\n  }\n  .subj-chip.active {\n    background: var(--accent-dim);\n    color: var(--accent);\n    border-color: var(--border);\n    border-top-color: #000000;\n  }\n\n  /* Task Card (Mode L/P/R, timer, badges) */\n  .task-card-item {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 14px;\n    padding: 10px 12px;\n    display: flex;\n    flex-direction: column;\n    gap: 7px;\n    transition: all 0.15s;\n  }\n  .task-card-item:hover {\n    border-color: var(--border-strong);\n    background: var(--bg-card-hover);\n  }\n  .task-card-item.done {\n    opacity: 0.55;\n  }\n  .task-row-top {\n    display: flex;\n    align-items: center;\n    gap: 9px;\n  }\n  .task-circle-check {\n    width: 17px;\n    height: 17px;\n    border-radius: 50%;\n    border: 1.5px solid var(--text-muted);\n    cursor: pointer;\n    display: grid;\n    place-items: center;\n    transition: all 0.15s;\n    flex-shrink: 0;\n  }\n  .task-card-item.done .task-circle-check {\n    background: var(--accent);\n    border-color: var(--accent);\n  }\n  .task-card-item.done .task-circle-check::after {\n    content: '\u2713';\n    font-size: 10px;\n    font-weight: 800;\n    color: var(--accent-text);\n  }\n  .task-meta-col {\n    flex: 1;\n    min-width: 0;\n  }\n  .task-title-text {\n    font-size: 12.5px;\n    font-weight: 700;\n    color: var(--text-primary);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .task-card-item.done .task-title-text {\n    text-decoration: line-through;\n  }\n  .task-topic-path {\n    font-size: 10px;\n    color: var(--text-muted);\n  }\n  .task-del-btn {\n    background: none;\n    border: none;\n    color: var(--text-sub);\n    font-size: 13px;\n    cursor: pointer;\n    opacity: 0.3;\n    transition: opacity 0.15s, color 0.15s;\n  }\n  .task-card-item:hover .task-del-btn { opacity: 1; }\n  .task-del-btn:hover { color: #f43f5e; }\n\n  /* Bottom line of task card */\n  .task-row-bottom {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding-top: 4px;\n    border-top: 1px solid rgba(255, 255, 255, 0.04);\n  }\n  .mode-pill-group {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    font-size: 9.5px;\n    color: var(--text-muted);\n  }\n  .mode-badge {\n    width: 17px;\n    height: 17px;\n    border-radius: 4px;\n    font-size: 9px;\n    font-weight: 800;\n    display: grid;\n    place-items: center;\n    cursor: pointer;\n    background: rgba(255, 255, 255, 0.05);\n    color: var(--text-sub);\n    transition: all 0.15s;\n  }\n  .mode-badge.active {\n    background: var(--accent);\n    color: var(--accent-text);\n    font-weight: 900;\n  }\n  .exam-badge {\n    font-size: 9px;\n    font-weight: 700;\n    padding: 2px 6px;\n    border-radius: 5px;\n    background: rgba(255, 255, 255, 0.05);\n    color: var(--text-muted);\n  }\n  .time-left-badge {\n    font-size: 9.5px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 600;\n    color: var(--flame);\n    display: flex;\n    align-items: center;\n    gap: 3px;\n  }\n\n  /* Add Task Button & Box */\n  .btn-add-action {\n    width: 100%;\n    padding: 10px;\n    background: var(--accent-grad);\n    color: var(--accent-text);\n    border: none;\n    border-radius: 12px;\n    font-size: 12px;\n    font-weight: 800;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 6px;\n    transition: filter 0.15s, transform 0.1s;\n    box-shadow: 0 4px 14px var(--accent-glow);\n    flex-shrink: 0;\n  }\n  .btn-add-action:hover {\n    filter: brightness(1.1);\n    transform: translateY(-1px);\n  }\n  .add-topic-box {\n    display: none;\n    flex-direction: column;\n    gap: 8px;\n    padding: 12px;\n    background: var(--bg-card);\n    border: 1px solid var(--border-strong);\n    border-radius: 14px;\n    flex-shrink: 0;\n  }\n  .inp-text {\n    width: 100%;\n    background: var(--bg-recessed);\n    border: 1px solid var(--border);\n    border-radius: 8px;\n    padding: 7px 10px;\n    color: #fff;\n    font-size: 11.5px;\n    outline: none;\n    font-family: inherit;\n  }\n  .inp-text:focus { border-color: var(--accent); }\n  select, select option {\n    color-scheme: dark;\n    background-color: #0e1420;\n    color: #f8fafc;\n  }\n\n  /* --------------------------------------------------------- */\n  /* WIDGET 2: \ud83d\uddd3\ufe0f TEST RADAR & CALENDAR (Preserved As-Is)     */\n  /* --------------------------------------------------------- */\n  .radar-hero {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 10px 12px;\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 14px;\n  }\n  .radar-hero-title {\n    font-size: 13px;\n    font-weight: 800;\n    color: var(--text-primary);\n  }\n  .radar-next-pill {\n    font-size: 10px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    color: var(--flame);\n    background: rgba(245, 158, 11, 0.12);\n    border: 1px solid rgba(245, 158, 11, 0.25);\n    padding: 2px 7px;\n    border-radius: 999px;\n  }\n\n  .calendar-box {\n    padding: 12px;\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 16px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  .cal-weekdays {\n    display: grid;\n    grid-template-columns: repeat(7, 1fr);\n    text-align: center;\n    font-family: 'JetBrains Mono', monospace;\n    font-size: 9px;\n    font-weight: 700;\n    color: var(--text-sub);\n  }\n  .cal-grid-cells {\n    display: grid;\n    grid-template-columns: repeat(7, 1fr);\n    gap: 4px;\n    text-align: center;\n    font-family: 'JetBrains Mono', monospace;\n  }\n  .cal-cell {\n    aspect-ratio: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    border-radius: 8px;\n    font-size: 10.5px;\n    cursor: pointer;\n    transition: all 0.15s;\n    color: var(--text-muted);\n    background: rgba(255, 255, 255, 0.02);\n    position: relative;\n  }\n  .cal-cell:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }\n  .cal-cell.today {\n    background: var(--accent);\n    color: var(--accent-text) !important;\n    font-weight: 800;\n    box-shadow: 0 0 10px var(--accent-glow);\n  }\n  .cal-cell.test-day {\n    border: 1px solid var(--flame);\n    color: var(--flame);\n    font-weight: 800;\n  }\n  .cal-cell.test-day::after {\n    content: '';\n    position: absolute;\n    bottom: 2px;\n    width: 4px;\n    height: 4px;\n    border-radius: 50%;\n    background: var(--flame);\n  }\n  .cal-cell.muted { opacity: 0.25; }\n\n  /* Upcoming Test Cards */\n  .radar-test-card {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 14px;\n    padding: 11px 13px;\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    transition: all 0.15s;\n  }\n  .radar-test-card:hover {\n    border-color: var(--border-strong);\n    background: var(--bg-card-hover);\n  }\n  .radar-card-head {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .radar-card-name {\n    font-size: 12.5px;\n    font-weight: 800;\n    color: var(--text-primary);\n  }\n  .radar-badge-pill {\n    font-size: 9.5px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    padding: 2px 7px;\n    border-radius: 6px;\n  }\n  .badge-amber {\n    background: rgba(245, 158, 11, 0.14);\n    color: #fbbf24;\n    border: 1px solid rgba(245, 158, 11, 0.3);\n  }\n  .badge-blue {\n    background: rgba(59, 130, 246, 0.14);\n    color: #60a5fa;\n    border: 1px solid rgba(59, 130, 246, 0.3);\n  }\n  .badge-rose {\n    background: rgba(244, 63, 94, 0.14);\n    color: #fb7185;\n    border: 1px solid rgba(244, 63, 94, 0.3);\n  }\n  .radar-card-meta {\n    font-size: 10px;\n    color: var(--text-muted);\n    display: flex;\n    justify-content: space-between;\n  }\n\n  /* --------------------------------------------------------- */\n  /* WIDGET 3: \u23f3 BACKLOGS RECOVERY (Akiva Reference Design)  */\n  /* --------------------------------------------------------- */\n  .backlog-banner-card {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 16px;\n    padding: 14px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    position: relative;\n    overflow: hidden;\n  }\n  .backlog-banner-top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n  }\n  .backlog-h {\n    font-size: 15px;\n    font-weight: 800;\n    color: var(--text-primary);\n  }\n  .backlog-sub {\n    font-size: 11px;\n    color: var(--text-muted);\n    line-height: 1.4;\n  }\n  .backlog-count-num {\n    font-size: 22px;\n    font-weight: 900;\n    font-family: 'JetBrains Mono', monospace;\n    color: var(--flame);\n  }\n  .backlog-range-pill {\n    font-size: 9.5px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    color: var(--text-muted);\n    background: rgba(255, 255, 255, 0.04);\n    border: 1px solid rgba(255, 255, 255, 0.08);\n    padding: 3px 8px;\n    border-radius: 6px;\n    display: inline-flex;\n    align-items: center;\n    gap: 4px;\n    align-self: flex-start;\n  }\n\n  /* Rescue All Banner */\n  .rescue-all-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 8px 12px;\n    background: rgba(245, 158, 11, 0.1);\n    border: 1px solid rgba(245, 158, 11, 0.25);\n    border-radius: 12px;\n    font-size: 11px;\n    color: #fcd34d;\n    font-weight: 600;\n  }\n  .btn-move-all {\n    background: var(--accent-grad);\n    color: var(--accent-text);\n    border: none;\n    font-size: 10px;\n    font-weight: 800;\n    padding: 4px 10px;\n    border-radius: 6px;\n    cursor: pointer;\n    transition: filter 0.15s;\n  }\n  .btn-move-all:hover { filter: brightness(1.15); }\n\n  /* Backlog Item Card with +Today Rescue button */\n  .backlog-item-card {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 14px;\n    padding: 10px 12px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n    transition: all 0.15s;\n  }\n  .backlog-item-card:hover {\n    border-color: var(--border-strong);\n    background: var(--bg-card-hover);\n  }\n  .backlog-meta-left {\n    flex: 1;\n    min-width: 0;\n  }\n  .backlog-title {\n    font-size: 12px;\n    font-weight: 700;\n    color: var(--text-primary);\n    white-space: nowrap;\n    overflow: hidden;\n    text-overflow: ellipsis;\n  }\n  .backlog-sub-row {\n    font-size: 10px;\n    color: var(--text-muted);\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-top: 2px;\n  }\n  .btn-rescue-today {\n    background: var(--accent-dim);\n    border: 1px solid var(--border-strong);\n    color: var(--accent);\n    font-size: 10.5px;\n    font-weight: 800;\n    padding: 4px 9px;\n    border-radius: 7px;\n    cursor: pointer;\n    white-space: nowrap;\n    transition: all 0.15s;\n  }\n  .btn-rescue-today:hover {\n    background: var(--accent);\n    color: var(--accent-text);\n  }\n\n  /* Zero Backlog Cute Mascot Card */\n  .zero-backlog-card {\n    text-align: center;\n    padding: 28px 16px;\n    background: var(--bg-card);\n    border: 1px dashed var(--border);\n    border-radius: 16px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 8px;\n  }\n  .fox-emoji { font-size: 38px; line-height: 1; }\n  .zero-h { font-size: 13px; font-weight: 800; color: var(--text-primary); }\n  .zero-p { font-size: 11px; color: var(--text-muted); max-width: 200px; line-height: 1.4; }\n\n  /* ========================================================= */\n  /* LIVE LOGO INDICATOR & SLIDING LOGO HUB (3 THEMES)        */\n  /* ========================================================= */\n  .d1-avatar-wrap {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 4px;\n    position: relative;\n    cursor: pointer;\n  }\n  .d1-live-ping {\n    position: absolute;\n    top: -2px;\n    right: -2px;\n    width: 10px;\n    height: 10px;\n    border-radius: 50%;\n    background: #10b981;\n    box-shadow: 0 0 10px #10b981;\n    animation: livePing 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n  }\n  @keyframes livePing {\n    0% { transform: scale(0.9); opacity: 1; }\n    50% { transform: scale(1.4); opacity: 0.5; }\n    100% { transform: scale(0.9); opacity: 1; }\n  }\n  .d1-live-tag {\n    display: flex;\n    align-items: center;\n    gap: 3px;\n    font-size: 8px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 800;\n    letter-spacing: 0.06em;\n    color: #10b981;\n    background: rgba(16, 185, 129, 0.12);\n    border: 1px solid rgba(16, 185, 129, 0.35);\n    padding: 1px 5px;\n    border-radius: 5px;\n    cursor: pointer;\n    transition: all 0.2s;\n  }\n  .d1-live-tag:hover {\n    background: rgba(16, 185, 129, 0.25);\n    transform: scale(1.05);\n  }\n  .d1-live-dot {\n    width: 5px;\n    height: 5px;\n    border-radius: 50%;\n    background: #10b981;\n    animation: liveDotPulse 1s alternate infinite;\n  }\n  @keyframes liveDotPulse {\n    from { opacity: 0.4; }\n    to { opacity: 1; }\n  }\n\n  /* SLIDING LOGO HUB DRAWER */\n  .hub-drawer {\n    width: 340px;\n    height: calc(100vh - 28px);\n    margin-left: 10px;\n    border-radius: 20px;\n    padding: 16px;\n    display: none;\n    flex-direction: column;\n    gap: 12px;\n    box-shadow: 0 25px 60px rgba(0,0,0,0.85);\n    overflow: hidden;\n    position: relative;\n    animation: hubSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;\n    transition: all 0.3s ease;\n  }\n  @keyframes hubSlideIn {\n    from { opacity: 0; transform: translateX(-16px) scale(0.98); }\n    to { opacity: 1; transform: translateX(0) scale(1); }\n  }\n\n  /* 3 DISTINCT THEMES FOR THE SLIDING HUB */\n  .hub-theme-sync {\n    /* Synced automatically with active 8 Animal Themes */\n    background: var(--bg-mesh), linear-gradient(180deg, var(--bg-recessed) 0%, var(--bg-base) 100%);\n    border: 1px solid var(--border-strong);\n    box-shadow: 0 20px 50px rgba(0,0,0,0.85);\n    --hub-accent: var(--accent);\n    --hub-glow: var(--accent-glow);\n    --hub-text-accent: var(--accent-text);\n    --hub-card-bg: var(--bg-card);\n    --hub-border: var(--border);\n  }\n\n  .hub-theme-cyber {\n    /* 1. Cyber Neon Teal */\n    background: #060f14;\n    background: linear-gradient(170deg, #0a1b24 0%, #050b0f 100%);\n    border: 1px solid rgba(20, 184, 166, 0.45);\n    box-shadow: 0 0 25px rgba(20, 184, 166, 0.2), 0 25px 60px rgba(0,0,0,0.85);\n    --hub-accent: #14b8a6;\n    --hub-glow: rgba(20, 184, 166, 0.4);\n    --hub-text-accent: #042f2e;\n    --hub-card-bg: rgba(20, 184, 166, 0.08);\n    --hub-border: rgba(20, 184, 166, 0.25);\n  }\n  .hub-theme-ember {\n    /* 2. Obsidian Amber Flame */\n    background: #0f0b06;\n    background: linear-gradient(170deg, #1f1408 0%, #0a0704 100%);\n    border: 1px solid rgba(245, 158, 11, 0.45);\n    box-shadow: 0 0 25px rgba(245, 158, 11, 0.2), 0 25px 60px rgba(0,0,0,0.85);\n    --hub-accent: #f59e0b;\n    --hub-glow: rgba(245, 158, 11, 0.4);\n    --hub-text-accent: #1a0f02;\n    --hub-card-bg: rgba(245, 158, 11, 0.08);\n    --hub-border: rgba(245, 158, 11, 0.25);\n  }\n  .hub-theme-quantum {\n    /* 3. Quantum Amethyst Violet */\n    background: #0e0818;\n    background: linear-gradient(170deg, #1b0f2e 0%, #090510 100%);\n    border: 1px solid rgba(168, 85, 247, 0.45);\n    box-shadow: 0 0 25px rgba(168, 85, 247, 0.2), 0 25px 60px rgba(0,0,0,0.85);\n    --hub-accent: #a855f7;\n    --hub-glow: rgba(168, 85, 247, 0.4);\n    --hub-text-accent: #ffffff;\n    --hub-card-bg: rgba(168, 85, 247, 0.08);\n    --hub-border: rgba(168, 85, 247, 0.25);\n  }\n\n  /* Hub Theme Selector Pills */\n  .hub-theme-bar {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 7px 10px;\n    background: rgba(0, 0, 0, 0.4);\n    border: 1px solid var(--hub-border);\n    border-radius: 12px;\n  }\n  .hub-theme-title {\n    font-size: 9.5px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n    letter-spacing: 0.06em;\n    color: var(--text-muted);\n    text-transform: uppercase;\n  }\n  .hub-theme-buttons {\n    display: flex;\n    gap: 4px;\n  }\n  .hub-theme-btn {\n    font-size: 9.5px;\n    font-weight: 700;\n    padding: 3px 7px;\n    border-radius: 6px;\n    border: 1px solid transparent;\n    background: rgba(255, 255, 255, 0.04);\n    color: var(--text-muted);\n    cursor: pointer;\n    transition: all 0.15s;\n  }\n  .hub-theme-btn:hover { color: #fff; background: rgba(255,255,255,0.08); }\n  .hub-theme-btn.active {\n    background: var(--hub-accent);\n    color: var(--hub-text-accent);\n    border-color: var(--hub-accent);\n    box-shadow: 0 0 8px var(--hub-glow);\n  }\n\n  /* Hub Profile Card */\n  .hub-profile-card {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    padding: 12px;\n    background: var(--hub-card-bg);\n    border: 1px solid var(--hub-border);\n    border-radius: 14px;\n  }\n  .hub-avatar-large {\n    width: 44px;\n    height: 44px;\n    border-radius: 14px;\n    background: var(--hub-accent);\n    color: var(--hub-text-accent);\n    font-weight: 800;\n    font-size: 18px;\n    display: grid;\n    place-items: center;\n    box-shadow: 0 0 14px var(--hub-glow);\n    position: relative;\n    flex-shrink: 0;\n  }\n  .hub-profile-info {\n    flex: 1;\n    min-width: 0;\n  }\n  .hub-profile-name {\n    font-size: 13.5px;\n    font-weight: 800;\n    color: var(--text-primary);\n  }\n  .hub-profile-target {\n    font-size: 10.5px;\n    color: var(--text-muted);\n    margin-top: 1px;\n  }\n\n  /* Live Focus Pomodoro Timer */\n  .hub-timer-box {\n    padding: 12px;\n    background: var(--bg-recessed);\n    border: 1px solid var(--hub-border);\n    border-radius: 14px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n    text-align: center;\n  }\n  .hub-timer-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    font-size: 10px;\n    font-weight: 700;\n    color: var(--text-muted);\n    text-transform: uppercase;\n  }\n  .hub-timer-digits {\n    font-size: 32px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n    letter-spacing: 0.05em;\n    color: var(--hub-accent);\n    text-shadow: 0 0 16px var(--hub-glow);\n  }\n  .hub-timer-controls {\n    display: flex;\n    justify-content: center;\n    gap: 8px;\n  }\n  .hub-timer-btn {\n    padding: 5px 12px;\n    border-radius: 7px;\n    font-size: 10.5px;\n    font-weight: 800;\n    cursor: pointer;\n    transition: all 0.15s;\n    border: none;\n  }\n  .hub-timer-btn.play {\n    background: var(--accent-grad);\n    color: var(--hub-text-accent);\n  }\n  .hub-timer-btn.reset {\n    background: rgba(255, 255, 255, 0.06);\n    color: var(--text-muted);\n    border: 1px solid rgba(255, 255, 255, 0.1);\n  }\n  .hub-timer-btn:hover { filter: brightness(1.15); transform: translateY(-1px); }\n\n  /* Quick Jump Links */\n  .hub-shortcuts-grid {\n    display: grid;\n    grid-template-columns: 1fr 1fr 1fr;\n    gap: 6px;\n  }\n  .hub-shortcut-card {\n    padding: 8px 6px;\n    background: var(--hub-card-bg);\n    border: 1px solid var(--hub-border);\n    border-radius: 10px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 3px;\n    cursor: pointer;\n    transition: all 0.15s;\n  }\n  .hub-shortcut-card:hover {\n    border-color: var(--hub-accent);\n    transform: translateY(-2px);\n    background: rgba(255, 255, 255, 0.06);\n  }\n  .hub-shortcut-icon { font-size: 16px; }\n  .hub-shortcut-label { font-size: 9.5px; font-weight: 700; color: var(--text-primary); text-align: center; }\n\n\n  /* --------------------------------------------------------- */\n  /* WIDGET 4: \ud83d\udd01 COACHING LECTURE REVISION (Adapted)          */\n  /* --------------------------------------------------------- */\n  .rev-card {\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 16px;\n    padding: 14px;\n    display: flex;\n    align-items: center;\n    gap: 14px;\n  }\n  .rev-dial-wrap { width: 54px; height: 54px; position: relative; flex-shrink: 0; }\n  .rev-dial-svg { width: 54px; height: 54px; transform: rotate(-90deg); }\n  .rev-dial-pct {\n    position: absolute; inset: 0;\n    display: flex; align-items: center; justify-content: center;\n    font-size: 12px; font-weight: 800; color: var(--text-primary);\n    font-family: 'JetBrains Mono', monospace;\n  }\n  .rev-card-info { flex: 1; min-width: 0; }\n  .rev-target-row { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 2px; }\n  .rev-target-title { font-size: 13.5px; font-weight: 800; color: var(--text-primary); }\n  .rev-ratio-text { font-size: 12px; font-weight: 800; color: var(--accent); font-family: 'JetBrains Mono', monospace; }\n  .rev-submsg { font-size: 10.5px; color: var(--text-muted); margin-bottom: 5px; line-height: 1.35; }\n  .rev-status-line { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 700; }\n  .rev-active-pill { display: flex; align-items: center; gap: 5px; color: var(--accent); }\n  .rev-active-dot { width: 6px; height: 6px; border-radius: 9999px; background: var(--accent); box-shadow: 0 0 6px var(--accent-glow); }\n\n  .rev-sec-head { display: flex; align-items: center; justify-content: space-between; }\n  .rev-sec-title { font-size: 10px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-muted); }\n  .rev-update-btn { background: none; border: none; color: var(--accent); font-size: 11px; font-weight: 700; cursor: pointer; }\n\n  .rev-item-row {\n    display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;\n    padding: 10px 12px; background: var(--bg-card); border: 1px solid var(--border);\n    border-radius: 13px; transition: all 0.15s;\n  }\n  .rev-item-row:hover { border-color: var(--border-strong); background: var(--bg-card-hover); }\n  .rev-item-left { display: flex; align-items: flex-start; gap: 11px; flex: 1; min-width: 0; cursor: pointer; }\n  .rev-round-check {\n    appearance: none; -webkit-appearance: none;\n    width: 19px; height: 19px; border: 2px solid var(--text-sub);\n    border-radius: 9999px; cursor: pointer; display: grid; place-content: center;\n    margin-top: 1px; flex-shrink: 0; transition: all 0.15s;\n  }\n  .rev-round-check:checked {\n    background: var(--accent); border-color: var(--accent);\n    box-shadow: 0 0 10px var(--accent-glow);\n  }\n  .rev-round-check:checked::before {\n    content: \"\"; width: 6px; height: 6px; background: var(--accent-text); border-radius: 9999px;\n  }\n  .rev-text-wrap { flex: 1; min-width: 0; }\n  .rev-name { font-size: 12.5px; font-weight: 700; color: var(--text-primary); }\n  .rev-round-check:checked ~ .rev-text-wrap .rev-name { text-decoration: line-through; color: var(--text-sub); }\n  .rev-desc { font-size: 10px; color: var(--text-muted); margin-top: 2px; }\n  .rev-subj-tag { font-size: 10px; font-weight: 800; font-family: 'JetBrains Mono', monospace; flex-shrink: 0; }\n  .subj-phy { color: #38bdf8; } .subj-chem { color: #34d399; } .subj-math { color: #c084fc; }\n\n  /* 3-Color Material Hierarchy (Primary + Secondary + Signal) */\n  .drawer-hud-title { color: var(--secondary); }\n  .progress-card, .rev-card, .radar-hero, .backlog-banner-card {\n    border-top: 2px solid #000000;\n    box-shadow: 0 10px 26px rgba(0,0,0,0.4), inset 0 1px 0 rgba(0, 0, 0, 0.6);\n  }\n  .rev-ratio-text, .radar-next-pill, .d1-day-indicator, .time-left-badge, .backlog-count-num {\n    color: var(--signal);\n  }\n  .rev-active-dot {\n    background: var(--signal);\n    box-shadow: 0 0 8px var(--signal);\n  }\n  .rev-active-pill { color: var(--signal); }\n  .d1-day-indicator {\n    border-color: var(--border);\n    background: var(--bg-elevated);\n  }\n  input[type=\"date\"] { color-scheme: dark; }\n\n\n  /* AUDITED DESIGN RULES: Surface Depth + Complement UI Roles + Tinted Neutrals */\n  .progress-card, .rev-card, .radar-hero, .backlog-banner-card, .task-card-item, .radar-test-card, .backlog-item-card, .rev-item-row {\n    box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.6), 0 8px 22px rgba(0, 0, 0, 0.35);\n    border-color: var(--border);\n    border-top-color: #000000;\n  }\n  .calendar-box {\n    background: var(--bg-recessed);\n    border: 1px solid var(--border);\n    box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.35);\n  }\n  /* --complement on Upcoming Test Date Ring, Countdown Badges, LIVE Badge, Weekend Indicator */\n  .cal-cell.test-day {\n    border: 1.5px solid var(--complement);\n    color: var(--complement);\n    background: var(--complement-dim);\n  }\n  .cal-cell.test-day::after { background: var(--complement); }\n  .radar-next-pill, .radar-badge-pill {\n    color: var(--complement) !important;\n    background: var(--complement-dim) !important;\n    border: 1px solid var(--complement-border) !important;\n  }\n  .d1-live-tag {\n    color: var(--complement);\n    background: var(--complement-dim);\n    border-color: var(--complement-border);\n  }\n  .d1-live-dot, .d1-live-ping {\n    background: var(--complement);\n    box-shadow: 0 0 8px var(--complement);\n  }\n  .cal-weekdays span:nth-child(1),\n  .cal-weekdays span:nth-child(7) {\n    color: var(--complement) !important;\n  }\n  /* Tinted neutral ink instead of flat #FFFFFF */\n  .inp-text, .drawer-hud-close:hover, .theme-pill-btn:hover { color: var(--text-primary); }\n\n\n  /* HUB COCKPIT WIDGETS (Scoreboard, PCM Calculator, 28-Day Heatmap) */\n  .hub-widget-card {\n    padding: 11px 12px;\n    background: var(--hub-card-bg);\n    border: 1px solid var(--hub-border);\n    border-radius: 14px;\n    box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.6);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  .hub-widget-head {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .hub-widget-title {\n    font-size: 10.5px;\n    font-weight: 800;\n    letter-spacing: 0.06em;\n    text-transform: uppercase;\n    color: var(--secondary);\n  }\n  .hub-widget-badge {\n    font-size: 10px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 800;\n    padding: 2px 7px;\n    border-radius: 6px;\n    color: var(--complement);\n    background: var(--complement-dim);\n    border: 1px solid var(--complement-border);\n  }\n  .pcm-seg-bar {\n    width: 100%;\n    height: 7px;\n    border-radius: 999px;\n    background: var(--bg-recessed);\n    border: 1px solid rgba(255,255,255,0.06);\n    display: flex;\n    gap: 2px;\n    padding: 1px;\n    overflow: hidden;\n  }\n  .pcm-row {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 6px 9px;\n    border-radius: 10px;\n    background: var(--bg-recessed);\n    border: 1px solid rgba(255,255,255,0.05);\n    font-size: 11px;\n  }\n  .pcm-btn {\n    padding: 2px 6px;\n    border-radius: 5px;\n    border: none;\n    font-size: 10px;\n    font-weight: 800;\n    font-family: 'JetBrains Mono', monospace;\n    cursor: pointer;\n    transition: filter 0.15s;\n  }\n  .pcm-btn:hover { filter: brightness(1.2); }\n  .hm-well {\n    padding: 8px;\n    border-radius: 10px;\n    background: var(--bg-recessed);\n    border: 1px solid rgba(255,255,255,0.05);\n    display: grid;\n    grid-template-columns: repeat(7, 1fr);\n    gap: 4px;\n  }\n  .hm-cell {\n    height: 18px;\n    display: grid;\n    place-items: center;\n    font-size: 9.5px;\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    color: var(--text-muted);\n    border-radius: 4px;\n    background: rgba(255,255,255,0.05);\n    cursor: pointer;\n    transition: transform 0.15s;\n  }\n  .hm-cell:hover { transform: scale(1.12); }\n  .hm-cell.l1 { background: color-mix(in srgb, var(--hub-accent) 30%, transparent); }\n  .hm-cell.l2 { background: color-mix(in srgb, var(--hub-accent) 60%, transparent); color: var(--text-primary); }\n  .hm-cell.l3 { background: var(--hub-accent); color: var(--accent-text); box-shadow: 0 0 6px var(--hub-glow); }\n  .hm-cell.today-cell { outline: 1.5px solid var(--complement); }\n  .hm-stats-row {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 6px;\n    text-align: center;\n  }\n  .hm-stat-box {\n    padding: 6px 4px;\n    border-radius: 9px;\n    background: var(--bg-recessed);\n    border: 1px solid rgba(255,255,255,0.05);\n  }\n  .hm-stat-val { font-size: 12px; font-weight: 800; font-family: 'JetBrains Mono', monospace; color: var(--text-primary); }\n  .hm-stat-lbl { font-size: 9px; color: var(--text-muted); margin-top: 1px; }\n\n\n  /* ========================================================= */\n  /* 8 HIGH-VISIBILITY THEME-SPECIFIC LIVE SIDEBAR ANIMATIONS  */\n  /* ========================================================= */\n  .d1-btn.active {\n    animation: activeIconPulse 2.4s ease-in-out infinite;\n  }\n  @keyframes activeIconPulse {\n    0%, 100% { box-shadow: 0 0 10px var(--accent-glow); }\n    50% { box-shadow: 0 0 20px var(--accent-glow), inset 0 0 8px var(--accent-dim); }\n  }\n\n  /* 1. \ud83d\udc3a WOLF: Molten Ember Forge Pulse + Rising Flame Beam */\n  [data-theme=\"mon\"] .d1-rail {\n    animation: wolfBorderPulse 2.8s ease-in-out infinite;\n  }\n  [data-theme=\"mon\"] .d1-rail::after {\n    inset: auto 0 0 0;\n    height: 180px;\n    background: linear-gradient(0deg, rgba(255, 90, 44, 0.45) 0%, rgba(234, 56, 76, 0.25) 45%, transparent 100%);\n    animation: wolfEmberRise 2.6s ease-in-out infinite;\n  }\n  @keyframes wolfBorderPulse {\n    0%, 100% { border-color: rgba(255, 90, 44, 0.35); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 12px rgba(255, 90, 44, 0.25); }\n    50% { border-color: rgba(125, 211, 252, 0.55); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 26px rgba(255, 90, 44, 0.5); }\n  }\n  @keyframes wolfEmberRise {\n    0% { transform: translateY(100%); opacity: 0.2; }\n    50% { opacity: 1; }\n    100% { transform: translateY(-420%); opacity: 0; }\n  }\n\n  /* 2. \ud83e\udd88 SHARK: Pelagic Sonar Wave + Bright Cyan Ping Line */\n  [data-theme=\"tue\"] .d1-rail {\n    animation: sharkRailGlow 3.2s ease-in-out infinite;\n  }\n  [data-theme=\"tue\"] .d1-rail::after {\n    inset: 0 0 auto 0;\n    height: 90px;\n    border-bottom: 2px solid rgba(0, 216, 180, 0.85);\n    background: linear-gradient(180deg, transparent 0%, rgba(0, 216, 180, 0.14) 55%, rgba(0, 216, 180, 0.42) 100%);\n    box-shadow: 0 6px 18px rgba(0, 216, 180, 0.45);\n    animation: sharkSonarSweep 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;\n  }\n  @keyframes sharkRailGlow {\n    0%, 100% { border-color: rgba(0, 216, 180, 0.3); }\n    50% { border-color: rgba(251, 113, 133, 0.55); }\n  }\n  @keyframes sharkSonarSweep {\n    0% { transform: translateY(-10px); }\n    100% { transform: translateY(580px); }\n  }\n\n  /* 3. \ud83e\udd89 OWL: Nocturne Aurora & Antique Brass Starlight */\n  [data-theme=\"wed\"] .d1-rail {\n    animation: owlAuraBreath 3.2s ease-in-out infinite;\n  }\n  [data-theme=\"wed\"] .d1-rail::before {\n    background:\n      radial-gradient(circle at 50% 18%, rgba(139, 92, 246, 0.48), transparent 48%),\n      radial-gradient(circle at 50% 52%, rgba(212, 163, 89, 0.32), transparent 42%),\n      radial-gradient(circle at 50% 85%, rgba(139, 92, 246, 0.45), transparent 48%);\n    animation: owlDrift 3.4s ease-in-out infinite alternate;\n  }\n  @keyframes owlAuraBreath {\n    0%, 100% { border-color: rgba(139, 92, 246, 0.35); box-shadow: 0 15px 40px rgba(0,0,0,0.75), 0 0 16px rgba(139, 92, 246, 0.3); }\n    50% { border-color: rgba(212, 163, 89, 0.7); box-shadow: 0 15px 40px rgba(0,0,0,0.75), 0 0 28px rgba(212, 163, 89, 0.45); }\n  }\n  @keyframes owlDrift {\n    0% { opacity: 0.45; transform: translateY(-18px) scale(0.96); }\n    100% { opacity: 1; transform: translateY(18px) scale(1.04); }\n  }\n\n  /* 4. \ud83d\udc09 VIPER: Bioluminescent Edge Laser Glide (Both Sides) */\n  [data-theme=\"thu\"] .d1-rail {\n    animation: viperBorder 3s ease-in-out infinite;\n  }\n  [data-theme=\"thu\"] .d1-rail::before {\n    inset: 0 auto auto 0;\n    width: 4px;\n    height: 150px;\n    background: linear-gradient(180deg, transparent 0%, #E87954 30%, #10B981 70%, transparent 100%);\n    box-shadow: 0 0 16px #10B981;\n    animation: viperEdgeGlideLeft 2.4s ease-in-out infinite alternate;\n  }\n  [data-theme=\"thu\"] .d1-rail::after {\n    inset: 0 0 auto auto;\n    width: 4px;\n    height: 150px;\n    background: linear-gradient(180deg, transparent 0%, #10B981 40%, #E87954 75%, transparent 100%);\n    box-shadow: 0 0 16px #10B981;\n    animation: viperEdgeGlide 2.4s ease-in-out infinite alternate;\n  }\n  @keyframes viperBorder {\n    0%, 100% { border-color: rgba(16, 185, 129, 0.32); }\n    50% { border-color: rgba(232, 121, 84, 0.6); }\n  }\n  @keyframes viperEdgeGlideLeft {\n    0% { transform: translateY(520px); }\n    100% { transform: translateY(0px); }\n  }\n  @keyframes viperEdgeGlide {\n    0% { transform: translateY(0px); }\n    100% { transform: translateY(520px); }\n  }\n\n  /* 5. \ud83e\udd81 LION: Sovereign Gold Diagonal Metallic Sheen */\n  [data-theme=\"fri\"] .d1-rail {\n    animation: lionBorder 3.2s ease-in-out infinite;\n  }\n  [data-theme=\"fri\"] .d1-rail::after {\n    background: linear-gradient(125deg, transparent 20%, rgba(229, 169, 60, 0.42) 48%, rgba(96, 165, 250, 0.28) 54%, transparent 78%);\n    background-size: 260% 260%;\n    animation: lionSheen 3.2s ease-in-out infinite;\n  }\n  @keyframes lionBorder {\n    0%, 100% { border-color: rgba(229, 169, 60, 0.35); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 14px rgba(229, 169, 60, 0.25); }\n    50% { border-color: rgba(96, 165, 250, 0.65); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 24px rgba(229, 169, 60, 0.45); }\n  }\n  @keyframes lionSheen {\n    0% { background-position: 0% 0%; }\n    50% { background-position: 100% 100%; }\n    100% { background-position: 0% 0%; }\n  }\n\n  /* 6. \ud83e\udd85 HAWK: Stealth Telemetry Laser Scan */\n  [data-theme=\"sat\"] .d1-rail {\n    animation: hawkBorder 2.4s ease-in-out infinite;\n  }\n  [data-theme=\"sat\"] .d1-rail::after {\n    inset: 0 0 auto 0;\n    height: 4px;\n    background: linear-gradient(90deg, transparent, #E11D48 35%, #2DD4BF 65%, transparent);\n    box-shadow: 0 0 16px #E11D48, 0 0 8px #2DD4BF;\n    animation: hawkScanline 2.2s ease-in-out infinite alternate;\n  }\n  @keyframes hawkBorder {\n    0%, 100% { border-color: rgba(225, 29, 72, 0.4); }\n    50% { border-color: rgba(45, 212, 191, 0.65); }\n  }\n  @keyframes hawkScanline {\n    0% { transform: translateY(10px); }\n    100% { transform: translateY(640px); }\n  }\n\n  /* 7. \ud83d\udc0b WHALE: Abyssal Moonlight Rising Tide */\n  [data-theme=\"sun\"] .d1-rail {\n    animation: whaleBorder 4s ease-in-out infinite;\n  }\n  [data-theme=\"sun\"] .d1-rail::before {\n    background:\n      radial-gradient(circle at 50% 88%, rgba(96, 165, 250, 0.42), transparent 55%),\n      radial-gradient(circle at 50% 14%, rgba(251, 191, 36, 0.34), transparent 48%);\n    animation: whaleTide 3.6s ease-in-out infinite alternate;\n  }\n  @keyframes whaleBorder {\n    0%, 100% { border-color: rgba(96, 165, 250, 0.35); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 14px rgba(96, 165, 250, 0.25); }\n    50% { border-color: rgba(251, 191, 36, 0.65); box-shadow: 0 15px 40px rgba(0,0,0,0.7), 0 0 24px rgba(251, 191, 36, 0.35); }\n  }\n  @keyframes whaleTide {\n    0% { opacity: 0.4; transform: translateY(14px) scale(0.95); }\n    100% { opacity: 1; transform: translateY(-14px) scale(1.05); }\n  }\n\n  /* 8. \ud83e\udd8a FOX: Kyoto Lantern Warm Glow & Pine Sway */\n  [data-theme=\"fox\"] .d1-rail {\n    animation: foxLanternGlow 3s ease-in-out infinite;\n  }\n  [data-theme=\"fox\"] .d1-rail::before {\n    background:\n      radial-gradient(circle at 50% 14%, rgba(232, 106, 51, 0.48), transparent 52%),\n      radial-gradient(circle at 50% 86%, rgba(78, 159, 118, 0.42), transparent 52%);\n    animation: foxSway 3.2s ease-in-out infinite alternate;\n  }\n  @keyframes foxLanternGlow {\n    0%, 100% { border-color: rgba(232, 106, 51, 0.4); box-shadow: 0 15px 40px rgba(0,0,0,0.75), 0 0 16px rgba(232, 106, 51, 0.28); }\n    50% { border-color: rgba(78, 159, 118, 0.7); box-shadow: 0 15px 40px rgba(0,0,0,0.75), 0 0 26px rgba(232, 106, 51, 0.48); }\n  }\n  @keyframes foxSway {\n    0% { opacity: 0.45; transform: translateY(-10px); }\n    100% { opacity: 1; transform: translateY(10px); }\n  }\n\n  \n  /* Study Time Interactive Scale & Fire Streak Cell */\n  .study-scale-box {\n    padding: 11px 12px;\n    background: var(--bg-card);\n    border: 1px solid var(--border);\n    border-radius: 14px;\n    box-shadow: inset 0 1px 0 rgba(0, 0, 0, 0.6);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  .study-range-slider {\n    -webkit-appearance: none;\n    appearance: none;\n    width: 100%;\n    height: 7px;\n    border-radius: 999px;\n    background: var(--bg-recessed);\n    border: 1px solid var(--border);\n    outline: none;\n    cursor: pointer;\n  }\n  .study-range-slider::-webkit-slider-thumb {\n    -webkit-appearance: none;\n    appearance: none;\n    width: 18px;\n    height: 18px;\n    border-radius: 50%;\n    background: var(--accent-grad);\n    border: 2px solid var(--text-primary);\n    box-shadow: 0 0 10px var(--accent-glow);\n    cursor: pointer;\n    transition: transform 0.15s;\n  }\n  .study-range-slider::-webkit-slider-thumb:hover { transform: scale(1.15); }\n  .hm-cell.has-fire {\n    display: grid;\n    place-items: center;\n    font-size: 9px;\n    line-height: 1;\n  }\n\n\n  /* Shark-specific Black Upper Border + Coral-Red Drawer Border */\n  [data-theme=\"tue\"] .akiva-drawer,\n  [data-theme=\"tue\"] .hub-drawer {\n    border: 1px solid rgba(251, 113, 133, 0.45);\n    border-top-color: #000000 !important;\n    box-shadow: 0 20px 50px rgba(0,0,0,0.85), 0 0 24px rgba(251, 113, 133, 0.16);\n  }\n\n\n\n  /* MOBILE SLIDE-IN / SWIPEABLE SIDEBAR */\n  .ak-mobile-tab, .ak-mobile-backdrop, .ak-mobile-hide-btn { display: none; }\n  @media (max-width: 768px) {\n    .akiva-dock-wrapper {\n      left: 10px;\n      top: 10px;\n      bottom: 10px;\n      transform: translateX(-84px);\n      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);\n      will-change: transform;\n    }\n    .akiva-dock-wrapper.mobile-open {\n      transform: translateX(0);\n    }\n    .akiva-dock-wrapper.dragging {\n      transition: none !important;\n    }\n    .d1-rail {\n      height: calc(100dvh - 20px) !important;\n      max-height: calc(100dvh - 20px) !important;\n      min-height: 360px;\n      padding: 10px 0 12px;\n      gap: 8px;\n    }\n    .akiva-drawer, .hub-drawer,\n    .akiva-drawer.expanded, .hub-drawer.expanded {\n      width: calc(100vw - 84px);\n      max-width: 340px;\n      height: calc(100dvh - 20px);\n      margin-left: 8px;\n    }\n    .ak-mobile-hide-btn {\n      display: grid;\n      place-items: center;\n      width: 32px;\n      height: 22px;\n      border-radius: 8px;\n      border: 1px solid var(--border);\n      background: rgba(255,255,255,0.06);\n      color: var(--text-muted);\n      font-size: 14px;\n      font-weight: 800;\n      line-height: 1;\n      cursor: pointer;\n      padding: 0;\n    }\n    .ak-mobile-tab {\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      position: fixed;\n      left: 0;\n      top: 44%;\n      transform: translateY(-50%);\n      width: 22px;\n      height: 60px;\n      border-radius: 0 12px 12px 0;\n      background: var(--bg-recessed, #0e141d);\n      border: 1px solid var(--border-strong, rgba(255,255,255,0.22));\n      border-left: none;\n      color: var(--accent, #a78bfa);\n      font-size: 16px;\n      font-weight: 800;\n      box-shadow: 4px 6px 18px rgba(0,0,0,0.65), 0 0 10px var(--accent-glow, transparent);\n      z-index: 9998;\n      cursor: pointer;\n      touch-action: none;\n      padding: 0;\n      transition: opacity 0.22s ease, transform 0.22s ease;\n    }\n    .ak-mobile-tab.hidden {\n      opacity: 0;\n      pointer-events: none;\n      transform: translate(-12px, -50%);\n    }\n    .ak-mobile-backdrop {\n      display: block;\n      position: fixed;\n      inset: 0;\n      background: rgba(0,0,0,0.48);\n      z-index: 9997;\n      opacity: 0;\n      pointer-events: none;\n      transition: opacity 0.25s ease;\n    }\n    .ak-mobile-backdrop.open {\n      opacity: 1;\n      pointer-events: auto;\n    }\n  }\n\n  .akiva-dock-wrapper { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; color: var(--text-primary); }\n\n";
      document.head.appendChild(st);
    }

    var wrap = document.createElement('div');
    wrap.innerHTML = "<div class=\"ak-mobile-backdrop\" id=\"akMobileBackdrop\" onclick=\"setMobileRailOpen(false)\"></div>\n<button type=\"button\" class=\"ak-mobile-tab\" id=\"akMobileTab\" aria-label=\"Open sidebar\" title=\"Slide sidebar in\">&#8250;</button>\n<div class=\"akiva-dock-wrapper\" id=\"dockWrap\">\n\n  <!-- 58px SLIM RAIL -->\n  <div class=\"d1-rail\">\n    <!-- Live Logo with Live Indicator (Click to slide open Live Hub) -->\n    <div class=\"d1-avatar-wrap\" onclick=\"toggleLogoHub()\" title=\"Click to slide open Live Cockpit Hub\">\n      <div class=\"d1-avatar\" id=\"logoBtn\">\n        <span>P</span>\n        <span class=\"d1-avatar-badge\" id=\"logoAnimalBadge\">\ud83e\udd89</span>\n        <span class=\"d1-live-ping\" title=\"Live System Online\"></span>\n      </div>\n      <div class=\"d1-live-tag\">\n        <span class=\"d1-live-dot\"></span>\n        <span>LIVE</span>\n      </div>\n    </div>\n\n    <!-- 3 Dedicated Widget Buttons -->\n    <button class=\"d1-btn\" id=\"dock-btn-task\" onclick=\"toggleActiveWidget('task')\" title=\"Today's Tasks (Akiva Progress & Targets)\">\n      <span id=\"dock-ico-task\">\ud83d\udccb</span>\n      <span class=\"d1-btn-badge\" id=\"dock-task-badge\">0</span>\n    </button>\n\n    <button class=\"d1-btn\" id=\"dock-btn-radar\" onclick=\"toggleActiveWidget('radar')\" title=\"Test Calendar & Upcoming Tests Radar\">\n      <span id=\"dock-ico-radar\">\ud83c\udfaf</span>\n    </button>\n\n    <button class=\"d1-btn\" id=\"dock-btn-future\" onclick=\"toggleActiveWidget('future')\" title=\"Future Tasks Planner\">\n      <span id=\"dock-ico-future\">\ud83d\ude80</span>\n      <span class=\"d1-btn-badge\" id=\"dock-future-badge\">0</span>\n    </button>\n\n    <button class=\"d1-btn\" id=\"dock-btn-backlog\" onclick=\"toggleActiveWidget('backlog')\" title=\"Backlog Recovery (7-Day Tracker)\">\n      <span id=\"dock-ico-backlog\">\u23f3</span>\n      <span class=\"d1-btn-badge\" id=\"dock-backlog-badge\" style=\"background:#f59e0b; color:#000;\">0</span>\n    </button>\n\n    <button class=\"d1-btn\" id=\"dock-btn-revision\" onclick=\"toggleActiveWidget('revision')\" title=\"Today's Revision Check\">\n      <span id=\"dock-ico-revision\">\ud83d\udd01</span>\n      <span class=\"d1-btn-badge\" id=\"dock-rev-badge\" style=\"background:#f59e0b; color:#000;\">!</span>\n    </button>\n\n    <!-- Rail Bottom Controls -->\n    <div class=\"d1-rail-bottom\">\n      <div class=\"d1-day-indicator\" id=\"railDayPill\" onclick=\"cycleAnimalTheme()\" title=\"Click to switch Animal Theme\">\ud83e\udd89 OWL</div>\n      <div class=\"d1-bottom-flame\" id=\"railFlameWrap\" onclick=\"toggleActiveWidget('hub')\" title=\"Live Streak\">\n        <span>\ud83d\udd25</span>\n        <span class=\"d1-flame-txt\" id=\"railFlameTxt\">8d</span>\n      </div>\n      <button type=\"button\" class=\"ak-mobile-hide-btn\" id=\"akMobileHideBtn\" onclick=\"setMobileRailOpen(false)\" title=\"Slide sidebar away\">&lsaquo;</button>\n    </div>\n    <div class=\"rail-resize-handle\" id=\"railResizeHandle\" title=\"Drag to resize rail length (Double-click to reset)\"></div>\n  </div>\n\n  <!-- ======================================================= -->\n    <!-- ======================================================= -->\n  <!-- SLIDING LOGO HUB (Slides from near Logo with 3 Themes)   -->\n  <!-- ======================================================= -->\n  <div class=\"hub-drawer hub-theme-sync\" id=\"drawer-hub\">\n    <!-- Live HUD Header -->\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\" style=\"color:var(--accent);\">\n        <span class=\"d1-live-dot\"></span>\n        <span id=\"hubLiveClock\">19:48:00 IST &bull; LIVE DESK</span>\n      </span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <div class=\"drawer-scroll-body\">\n      <!-- Student Profile Card -->\n      <div class=\"hub-profile-card\">\n        <div class=\"hub-avatar-large\"><span>P</span></div>\n        <div class=\"hub-profile-info\">\n          <div class=\"hub-profile-name\">Pranay Surjuse</div>\n          <div class=\"hub-profile-target\">JEE 2026 Aspirant &bull; Target: 99.5%ile</div>\n          <div id=\"hubProfileStreak\" style=\"font-size:10px; font-weight:700; color:var(--flame); margin-top:2px;\">\ud83d\udd25 8 Days Active Streak</div>\n        </div>\n      </div>\n\n      <!-- Interactive Study Time Scale (0h - 14h) -->\n      <div class=\"study-scale-box\">\n        <div class=\"hub-widget-head\">\n          <span class=\"hub-widget-title\">\u23f1\ufe0f Today's Self Study Time</span>\n          <span class=\"hub-widget-badge\" id=\"studyTimeValBadge\">6.5 hrs</span>\n        </div>\n        <input type=\"range\" class=\"study-range-slider\" id=\"studyTimeSlider\" min=\"0\" max=\"14\" step=\"0.5\" value=\"6.5\" oninput=\"onStudyScaleInput(this.value)\">\n        <div style=\"display:flex; justify-content:space-between; align-items:center; font-size:9.5px; color:var(--text-muted);\">\n          <span>0h</span>\n          <div style=\"display:flex; gap:5px;\">\n            <button class=\"pcm-btn\" style=\"background:rgba(255,255,255,0.06); color:var(--text-muted);\" onclick=\"stepStudyTime(-0.5)\">-0.5h</button>\n            <button class=\"pcm-btn\" style=\"background:var(--accent-dim); color:var(--accent);\" onclick=\"stepStudyTime(0.5)\">+0.5h</button>\n          </div>\n          <span>14h</span>\n        </div>\n      </div>\n\n      <!-- Daily Scoreboard (Unified Ring & Velocity) -->\n      <div class=\"hub-widget-card\">\n        <div class=\"hub-widget-head\">\n          <span class=\"hub-widget-title\">Daily Scoreboard</span>\n          <span class=\"hub-widget-badge\" id=\"hubScoreStatus\">ON TRACK</span>\n        </div>\n        <div style=\"display:flex; align-items:center; gap:12px; background:var(--bg-recessed); padding:9px 10px; border-radius:11px; border:1px solid rgba(255,255,255,0.05);\">\n          <div style=\"position:relative; width:46px; height:46px; flex-shrink:0;\">\n            <svg style=\"width:46px; height:46px; transform:rotate(-90deg);\" viewBox=\"0 0 36 36\">\n              <circle cx=\"18\" cy=\"18\" r=\"14\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"3.5\" fill=\"none\"/>\n              <circle id=\"hubScoreArc\" cx=\"18\" cy=\"18\" r=\"14\" stroke=\"var(--accent)\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\" stroke-dasharray=\"87.96\" stroke-dashoffset=\"44\" style=\"transition:stroke-dashoffset 0.4s ease;\"/>\n            </svg>\n            <div id=\"hubScorePct\" style=\"position:absolute; inset:0; display:grid; place-items:center; font-size:10.5px; font-weight:800; font-family:'JetBrains Mono', monospace; color:var(--text-primary);\">0%</div>\n          </div>\n          <div style=\"flex:1; display:grid; grid-template-columns:1fr 1fr; gap:4px 8px; font-size:10px;\">\n            <div><span style=\"color:var(--text-muted);\">Tasks:</span> <strong id=\"hubSumTasks\" style=\"color:var(--text-primary); font-family:'JetBrains Mono', monospace;\">0/0</strong></div>\n            <div><span style=\"color:var(--text-muted);\">Revision:</span> <strong id=\"hubSumRev\" style=\"color:var(--complement); font-family:'JetBrains Mono', monospace;\">0/0</strong></div>\n            <div><span style=\"color:var(--text-muted);\">Questions:</span> <strong id=\"hubSumQs\" style=\"color:var(--accent); font-family:'JetBrains Mono', monospace;\">0/90</strong></div>\n            <div><span style=\"color:var(--text-muted);\">Study:</span> <strong id=\"hubSumFocus\" style=\"color:var(--text-primary); font-family:'JetBrains Mono', monospace;\">6.5h</strong></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Daily Questions Calculator -->\n      <div class=\"hub-widget-card\">\n        <div class=\"hub-widget-head\">\n          <span class=\"hub-widget-title\">Daily Questions</span>\n          <span class=\"hub-widget-badge\" id=\"pcmTotBadge\" onclick=\"editPcmAim()\" style=\"cursor:pointer;\" title=\"Click to edit daily question aim\">0 / 90 Qs</span>\n        </div>\n        <div class=\"pcm-seg-bar\">\n          <div id=\"pcmBarPhy\" style=\"height:100%; background:#38bdf8; border-radius:999px; width:0%; transition:width 0.3s;\"></div>\n          <div id=\"pcmBarChem\" style=\"height:100%; background:#34d399; border-radius:999px; width:0%; transition:width 0.3s;\"></div>\n          <div id=\"pcmBarMath\" style=\"height:100%; background:#c084fc; border-radius:999px; width:0%; transition:width 0.3s;\"></div>\n        </div>\n        <div style=\"display:flex; flex-direction:column; gap:5px;\">\n          <div class=\"pcm-row\">\n            <span style=\"color:#38bdf8; font-weight:700;\">Physics</span>\n            <div style=\"display:flex; align-items:center; gap:4px;\">\n              <button class=\"pcm-btn\" style=\"background:rgba(255,255,255,0.06); color:var(--text-muted);\" onclick=\"chgPcmQ('Phy', -1)\">-</button>\n              <span id=\"pcmValPhy\" style=\"font-family:'JetBrains Mono', monospace; font-weight:700; min-width:46px; text-align:center; color:var(--text-primary);\">0 / 30</span>\n              <button class=\"pcm-btn\" style=\"background:rgba(56,189,248,0.16); color:#38bdf8;\" onclick=\"chgPcmQ('Phy', 1)\">+1</button>\n              <button class=\"pcm-btn\" style=\"background:rgba(56,189,248,0.16); color:#38bdf8;\" onclick=\"chgPcmQ('Phy', 5)\">+5</button>\n            </div>\n          </div>\n          <div class=\"pcm-row\">\n            <span style=\"color:#34d399; font-weight:700;\">Chemistry</span>\n            <div style=\"display:flex; align-items:center; gap:4px;\">\n              <button class=\"pcm-btn\" style=\"background:rgba(255,255,255,0.06); color:var(--text-muted);\" onclick=\"chgPcmQ('Chem', -1)\">-</button>\n              <span id=\"pcmValChem\" style=\"font-family:'JetBrains Mono', monospace; font-weight:700; min-width:46px; text-align:center; color:var(--text-primary);\">0 / 30</span>\n              <button class=\"pcm-btn\" style=\"background:rgba(52,211,153,0.16); color:#34d399;\" onclick=\"chgPcmQ('Chem', 1)\">+1</button>\n              <button class=\"pcm-btn\" style=\"background:rgba(52,211,153,0.16); color:#34d399;\" onclick=\"chgPcmQ('Chem', 5)\">+5</button>\n            </div>\n          </div>\n          <div class=\"pcm-row\">\n            <span style=\"color:#c084fc; font-weight:700;\">Maths</span>\n            <div style=\"display:flex; align-items:center; gap:4px;\">\n              <button class=\"pcm-btn\" style=\"background:rgba(255,255,255,0.06); color:var(--text-muted);\" onclick=\"chgPcmQ('Math', -1)\">-</button>\n              <span id=\"pcmValMath\" style=\"font-family:'JetBrains Mono', monospace; font-weight:700; min-width:46px; text-align:center; color:var(--text-primary);\">0 / 30</span>\n              <button class=\"pcm-btn\" style=\"background:rgba(192,132,252,0.16); color:#c084fc;\" onclick=\"chgPcmQ('Math', 1)\">+1</button>\n              <button class=\"pcm-btn\" style=\"background:rgba(192,132,252,0.16); color:#c084fc;\" onclick=\"chgPcmQ('Math', 5)\">+5</button>\n            </div>\n          </div>\n        </div>\n        <div style=\"display:flex; justify-content:space-between; align-items:center; font-size:9.5px; color:var(--text-muted); padding-top:2px;\">\n          <span>Daily Aim per Subject: <strong id=\"pcmAimDisplay\" style=\"color:var(--text-primary);\">30</strong></span>\n          <button onclick=\"editPcmAim()\" style=\"background:none; border:none; color:var(--accent); font-size:9.5px; font-weight:700; cursor:pointer;\">Edit Aim</button>\n        </div>\n      </div>\n\n      <!-- \ud83d\udd25 Streak & Consistency (From Day 8) -->\n      <div class=\"hub-widget-card\">\n                <div class=\"hub-widget-head\">\n          <span class=\"hub-widget-title\">\ud83d\udd25 Streak &amp; Consistency <button onclick=\"resetStreakToDay8()\" title=\"Reset Today\" style=\"background:none; border:none; color:var(--text-muted); font-size:9.5px; cursor:pointer; margin-left:4px;\">\u21ba</button></span>\n          <span class=\"hub-widget-badge\" id=\"hmConsistBadge\" onclick=\"toggleSprintEditBox()\" style=\"cursor:pointer;\" title=\"Click to edit Start & Target Dates\">Target: 31 Jan &bull; 0%</span>\n        </div>\n        <div class=\"add-topic-box\" id=\"sprintEditBox\" style=\"gap:6px; padding:9px;\">\n          <div style=\"display:flex; justify-content:space-between; align-items:center;\">\n            <span style=\"font-size:10px; font-weight:800; color:var(--secondary); text-transform:uppercase;\">Edit Sprint Dates</span>\n            <button onclick=\"toggleSprintEditBox()\" style=\"background:none; border:none; color:var(--text-muted); cursor:pointer;\">&times;</button>\n          </div>\n          <div style=\"display:flex; gap:6px; font-size:10px;\">\n            <div style=\"flex:1;\"><div style=\"color:var(--text-muted); margin-bottom:2px;\">Start</div><input type=\"date\" id=\"sprintStartInp\" class=\"inp-text\" style=\"padding:4px 6px; font-size:10.5px;\"></div>\n            <div style=\"flex:1;\"><div style=\"color:var(--text-muted); margin-bottom:2px;\">Target</div><input type=\"date\" id=\"sprintEndInp\" class=\"inp-text\" style=\"padding:4px 6px; font-size:10.5px;\"></div>\n          </div>\n          <div style=\"display:flex; justify-content:space-between; gap:6px; margin-top:2px;\">\n            <button onclick=\"resetSprintCurrentMonth()\" style=\"background:rgba(255,255,255,0.06); border:1px solid var(--border); color:var(--text-muted); border-radius:6px; padding:4px 8px; font-size:10px; font-weight:700; cursor:pointer;\">This Month</button>\n            <button onclick=\"saveSprintDates()\" style=\"background:var(--accent-grad); color:var(--accent-text); border:none; border-radius:6px; padding:4px 12px; font-size:10.5px; font-weight:800; cursor:pointer;\">Save Dates</button>\n          </div>\n        </div>\n                <div class=\"hm-well\" id=\"hubHeatmapGrid\"></div>\n        <button id=\"pullStickyBtn\" onclick=\"pullTodaySticky()\" style=\"width:100%; padding:8px 10px; border-radius:10px; border:1px dashed var(--complement-border); background:var(--complement-dim); color:var(--complement); font-size:11px; font-weight:800; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px; transition:all 0.2s;\">\n          <span>\ud83d\uddd2\ufe0f</span> Pull Today's Sticky (Mark Productive)\n        </button>\n        <div class=\"hm-stats-row\">\n          <div class=\"hm-stat-box\">\n            <div class=\"hm-stat-val\" id=\"hmActiveDays\" onclick=\"editStreakDays()\" style=\"color:var(--accent); cursor:pointer;\" title=\"Click to edit streak / active days\">1/31</div>\n            <div class=\"hm-stat-lbl\">Active Days</div>\n          </div>\n          <div class=\"hm-stat-box\">\n            <div style=\"display:flex; align-items:center; justify-content:center; gap:4px;\">\n              <button class=\"pcm-btn\" style=\"background:rgba(255,255,255,0.06); color:var(--text-muted); padding:1px 5px;\" onclick=\"stepStreak(-1)\" title=\"Decrease streak\">-</button>\n              <div class=\"hm-stat-val\" id=\"hmStreakFire\" onclick=\"editStreakDays()\" style=\"color:var(--complement); cursor:pointer;\" title=\"Click to edit streak\">\ud83d\udd25 8d</div>\n              <button class=\"pcm-btn\" style=\"background:var(--complement-dim); color:var(--complement); padding:1px 5px;\" onclick=\"stepStreak(1)\" title=\"Increase streak\">+</button>\n            </div>\n            <div class=\"hm-stat-lbl\">Streak Fire</div>\n          </div>\n          <div class=\"hm-stat-box\">\n            <div class=\"hm-stat-val\" id=\"hmBestStreak\">8d</div>\n            <div class=\"hm-stat-lbl\">Best Streak</div>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n\n  <!-- DRAWER 1: \ud83d\udccb TODAY'S TASKS (Dedicated Widget)           -->\n  <!-- ======================================================= -->\n  <div class=\"akiva-drawer\" id=\"drawer-task\">\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\" id=\"deskTimeTitle\">DESK &bull; 7:30 PM</span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <!-- Today's Progress Card -->\n    <div class=\"progress-card\">\n      <div class=\"progress-card-top\">\n        <div>\n          <div class=\"progress-h\">Today's Progress</div>\n          <div class=\"progress-sub\" id=\"taskSubRemaining\">You're 2 tasks away from finishing</div>\n        </div>\n      </div>\n      <div class=\"progress-stats-row\">\n        <div class=\"progress-ring-box\">\n          <svg class=\"progress-ring-svg\" viewBox=\"0 0 36 36\">\n            <circle cx=\"18\" cy=\"18\" r=\"14\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"3.5\" fill=\"none\"/>\n            <circle id=\"task-ring-arc\" cx=\"18\" cy=\"18\" r=\"14\" stroke=\"var(--accent)\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"\n                    stroke-dasharray=\"87.96\" stroke-dashoffset=\"87.96\" style=\"transition: stroke-dashoffset 0.4s ease;\"/>\n          </svg>\n          <div class=\"ring-pct-txt\" id=\"ringPctTxt\">0%</div>\n        </div>\n        <div class=\"pill-stats-grid\">\n          <div class=\"stat-pill planned\">\n            <span class=\"stat-pill-num\" id=\"statPlannedNum\">0</span>\n            <span class=\"stat-pill-lbl\">Planned</span>\n          </div>\n          <div class=\"stat-pill completed\">\n            <span class=\"stat-pill-num\" id=\"statCompletedNum\">0</span>\n            <span class=\"stat-pill-lbl\">Completed</span>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <!-- Filter & Category Bars -->\n    <div class=\"task-filter-bar\">\n      <button class=\"task-sub-btn active\" id=\"filter-btn-today\" onclick=\"setTaskViewFilter('today')\">Today's Task</button>\n      <button class=\"task-sub-btn\" id=\"filter-btn-completed\" onclick=\"setTaskViewFilter('completed')\">Completed Tasks</button>\n    </div>\n\n    <div class=\"subj-filter-row\">\n      <span class=\"subj-chip active\" onclick=\"setSubjFilter('All')\">All</span>\n      <span class=\"subj-chip\" onclick=\"setSubjFilter('Physics')\">Physics</span>\n      <span class=\"subj-chip\" onclick=\"setSubjFilter('Chemistry')\">Chemistry</span>\n      <span class=\"subj-chip\" onclick=\"setSubjFilter('Maths')\">Maths</span>\n    </div>\n\n    <!-- Scrollable Tasks List -->\n    <div class=\"drawer-scroll-body\" id=\"taskListContainer\"></div>\n\n    <!-- Add Task Button -->\n    <button class=\"btn-add-action\" onclick=\"toggleTaskAddBox()\">\n      <span>+</span> Add Topic For Today\n    </button>\n\n    <!-- Inline Add Box -->\n    <div class=\"add-topic-box\" id=\"taskAddBox\">\n      <input type=\"text\" class=\"inp-text\" id=\"newTaskTitleInp\" placeholder=\"e.g. Kinematics Lecture 4, Mole Concepts PYQs...\">\n      <div style=\"display:flex; gap:6px;\">\n        <select id=\"newTaskSubjSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"Physics\">Physics</option>\n          <option value=\"Chemistry\">Chemistry</option>\n          <option value=\"Maths\">Maths</option>\n        </select>\n        <select id=\"newTaskModeSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"L\">Mode: Lecture (L)</option>\n          <option value=\"P\">Mode: Practice (P)</option>\n          <option value=\"R\">Mode: Revision (R)</option>\n        </select>\n      </div>\n      <div style=\"display:flex; justify-content:flex-end; gap:6px; margin-top:4px;\">\n        <button onclick=\"toggleTaskAddBox()\" style=\"background:none; border:none; color:var(--text-muted); font-size:11px; cursor:pointer;\">Cancel</button>\n        <button onclick=\"saveNewTask()\" style=\"background:var(--accent); color:var(--accent-text); border:none; border-radius:6px; padding:5px 12px; font-size:11px; font-weight:800; cursor:pointer;\">Save</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ======================================================= -->\n  <!-- DRAWER 2: \ud83d\uddd3\ufe0f TEST RADAR & CALENDAR (Dedicated Widget)   -->\n  <!-- ======================================================= -->\n  <div class=\"akiva-drawer\" id=\"drawer-radar\">\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\" id=\"radarHudMonthTitle\">TEST RADAR &bull; NOVEMBER 2026</span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <div class=\"radar-hero\">\n      <div>\n        <div class=\"radar-hero-title\">Coaching Test Calendar</div>\n        <div style=\"font-size:10px; color:var(--text-muted);\">JEE Main &amp; Advanced Schedule</div>\n      </div>\n      <span class=\"radar-next-pill\">Next Test: in 2d</span>\n    </div>\n\n    <!-- Mini Calendar -->\n    <div class=\"calendar-box\">\n      <div style=\"display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;\"><button onclick=\"shiftCalMonth(-1)\" style=\"background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:12px; padding:0 6px;\">&lsaquo;</button><span id=\"calMonthLbl\" style=\"font-size:11px; font-weight:800; color:var(--text-primary); letter-spacing:0.04em;\">November 2026</span><button onclick=\"shiftCalMonth(1)\" style=\"background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:12px; padding:0 6px;\">&rsaquo;</button></div>\n      <div class=\"cal-weekdays\">\n        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>\n      </div>\n      <div class=\"cal-grid-cells\" id=\"radarCalGrid\"></div>\n    </div>\n\n    <!-- Upcoming Test Cards List -->\n    <div class=\"drawer-scroll-body\" id=\"radarCardsContainer\"></div>\n\n    <!-- Add Test Button & Inline Form -->\n    <button class=\"btn-add-action\" onclick=\"toggleTestAddBox()\">\n      <span>+</span> Add Upcoming Test\n    </button>\n\n    <div class=\"add-topic-box\" id=\"testAddBox\">\n      <select class=\"inp-text\" id=\"newTestNameInp\" style=\"background:rgba(0,0,0,0.5); color:#fff;\">\n        <option value=\"Physics\">Physics</option>\n        <option value=\"Chemistry\">Chemistry</option>\n        <option value=\"Maths\">Maths</option>\n        <option value=\"Combine\">Combine</option>\n        <option value=\"AITS / Full Mock\">AITS / Full Mock</option>\n      </select>\n      <div style=\"display:flex; gap:6px;\">\n        <input type=\"date\" class=\"inp-text\" id=\"newTestDateInp\" style=\"flex:1;\">\n        <select id=\"newTestSubjSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"Physics\">Physics</option>\n          <option value=\"Chemistry\">Chemistry</option>\n          <option value=\"Maths\">Maths</option>\n          <option value=\"Combine\">Combine</option>\n        </select>\n        <select id=\"newTestPatternSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"JEE Main\">JEE Main</option>\n          <option value=\"JEE Adv (P1+P2)\">JEE Adv (P1+P2)</option>\n        </select>\n      </div>\n      <input type=\"text\" class=\"inp-text\" id=\"newTestSyllabusInp\" placeholder=\"Syllabus (e.g. Electrostatics \u2022 GOC)\">\n      <div style=\"display:flex; justify-content:flex-end; gap:6px; margin-top:2px;\">\n        <button onclick=\"toggleTestAddBox()\" style=\"background:none; border:none; color:var(--text-muted); font-size:11px; cursor:pointer;\">Cancel</button>\n        <button onclick=\"saveNewTest()\" style=\"background:var(--accent-grad); color:var(--accent-text); border:none; border-radius:6px; padding:5px 12px; font-size:11px; font-weight:800; cursor:pointer;\">Save Test</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ======================================================= -->\n  \n  <!-- ======================================================= -->\n  <!-- DRAWER 5: \ud83d\udcc5 FUTURE TASKS PLANNER (Any Date + Edit)     -->\n  <!-- ======================================================= -->\n  <div class=\"akiva-drawer\" id=\"drawer-future\">\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\">\ud83d\udcc5 FUTURE TASKS PLANNER</span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <!-- Flexible Date Picker & Quick Jumps -->\n    <div style=\"background:var(--bg-card); border:1px solid var(--border); border-radius:14px; padding:10px 12px; display:flex; flex-direction:column; gap:8px;\">\n      <div style=\"display:flex; justify-content:space-between; align-items:center; gap:8px;\">\n        <span style=\"font-size:11px; font-weight:700; color:var(--text-muted);\">Plan for Date:</span>\n        <input type=\"date\" id=\"futureDatePicker\" class=\"inp-text\" style=\"width:auto; padding:4px 8px; font-size:11px;\" onchange=\"onFutureDateChange()\">\n      </div>\n      <div style=\"display:flex; gap:5px;\">\n        <span class=\"subj-chip\" onclick=\"jumpFutureDays(1)\">Tomorrow</span>\n        <span class=\"subj-chip\" onclick=\"jumpFutureDays(3)\">+3 Days</span>\n        <span class=\"subj-chip\" onclick=\"jumpFutureDays(7)\">+1 Week</span>\n        <span class=\"subj-chip active\" onclick=\"jumpFutureDays(0)\">All Future</span>\n      </div>\n    </div>\n\n    <!-- Future Tasks List -->\n    <div class=\"drawer-scroll-body\" id=\"futureTasksContainer\"></div>\n\n    <!-- Add Future Task Button & Form -->\n    <button class=\"btn-add-action\" onclick=\"toggleFutureAddBox()\">\n      <span>+</span> Plan Future Task\n    </button>\n\n    <div class=\"add-topic-box\" id=\"futureAddBox\">\n      <input type=\"text\" class=\"inp-text\" id=\"newFutureTitleInp\" placeholder=\"e.g. Rotational Dynamics PYQs...\">\n      <div style=\"display:flex; gap:6px;\">\n        <input type=\"date\" class=\"inp-text\" id=\"newFutureDateInp\" style=\"flex:1;\">\n        <select id=\"newFutureSubjSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"Physics\">Physics</option>\n          <option value=\"Chemistry\">Chemistry</option>\n          <option value=\"Maths\">Maths</option>\n        </select>\n      </div>\n      <div style=\"display:flex; gap:6px; align-items:center;\">\n        <select id=\"newFutureModeSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"L\">Mode: Lecture (L)</option>\n          <option value=\"P\">Mode: Practice (P)</option>\n          <option value=\"R\">Mode: Revision (R)</option>\n        </select>\n        <button onclick=\"toggleFutureAddBox()\" style=\"background:none; border:none; color:var(--text-muted); font-size:11px; cursor:pointer;\">Cancel</button>\n        <button onclick=\"saveFutureTask()\" style=\"background:var(--accent-grad); color:var(--accent-text); border:none; border-radius:6px; padding:5px 12px; font-size:11px; font-weight:800; cursor:pointer;\">Save</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- DRAWER 3: \u23f3 BACKLOGS RECOVERY (Dedicated Widget)       -->\n  <!-- ======================================================= -->\n  <div class=\"akiva-drawer\" id=\"drawer-backlog\">\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\">BACKLOG RECOVERY HUD</span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <!-- Backlog Header Banner Card -->\n    <div class=\"backlog-banner-card\">\n      <div class=\"backlog-banner-top\">\n        <div>\n          <div class=\"backlog-h\">Backlog Recovery</div>\n          <div class=\"backlog-sub\">Missed self-study tasks appear here automatically.</div>\n        </div>\n        <div class=\"backlog-count-num\" id=\"backlogTotalDisplay\">0</div>\n      </div>\n      <div class=\"backlog-range-pill\">\n        <span>\ud83d\udcc5</span>\n        <span>7-Day Tracking Range &bull; Active</span>\n      </div>\n    </div>\n\n    <!-- Rescue All Action Bar -->\n    <div class=\"rescue-all-bar\" id=\"rescueAllBar\">\n      <span>\u23f3 Missed tasks found</span>\n      <button class=\"btn-move-all\" onclick=\"rescueAllBacklogs()\">+ Move All to Today</button>\n    </div>\n\n    <!-- Scrollable Backlogs List -->\n    <div class=\"drawer-scroll-body\" id=\"backlogItemsContainer\"></div>\n\n    <!-- Add To Backlog Button -->\n    <button class=\"btn-add-action\" style=\"background:#f59e0b; color:#1c1002;\" onclick=\"toggleBacklogAddBox()\">\n      <span>+</span> Add Topic To Backlog\n    </button>\n\n    <!-- Inline Add Box for Backlog -->\n    <div class=\"add-topic-box\" id=\"backlogAddBox\">\n      <input type=\"text\" class=\"inp-text\" id=\"newBacklogTitleInp\" placeholder=\"e.g. Ionic Equilibrium Buffer Formulas...\">\n      <div style=\"display:flex; gap:6px;\">\n        <select id=\"newBacklogSubjSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"Physics\">Physics</option>\n          <option value=\"Chemistry\">Chemistry</option>\n          <option value=\"Maths\">Maths</option>\n        </select>\n        <select id=\"newBacklogDaysAgoSel\" style=\"flex:1; background:rgba(0,0,0,0.5); border:1px solid var(--border); color:#fff; border-radius:6px; padding:5px 8px; font-size:11px;\">\n          <option value=\"1\">Missed 1 day ago</option>\n          <option value=\"2\">Missed 2 days ago</option>\n          <option value=\"3\">Missed 3 days ago</option>\n        </select>\n      </div>\n      <div style=\"display:flex; justify-content:flex-end; gap:6px; margin-top:4px;\">\n        <button onclick=\"toggleBacklogAddBox()\" style=\"background:none; border:none; color:var(--text-muted); font-size:11px; cursor:pointer;\">Cancel</button>\n        <button onclick=\"saveNewBacklog()\" style=\"background:#f59e0b; color:#1c1002; border:none; border-radius:6px; padding:5px 12px; font-size:11px; font-weight:800; cursor:pointer;\">Save</button>\n      </div>\n    </div>\n  </div>\n\n\n  <!-- ======================================================= -->\n  <!-- DRAWER 4: \ud83d\udd01 COACHING LECTURE REVISION (Adapted)        -->\n  <!-- ======================================================= -->\n  <div class=\"akiva-drawer\" id=\"drawer-revision\">\n    <div class=\"drawer-hud\">\n      <span class=\"drawer-hud-title\">\n        <svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"17 1 21 5 17 9\"></polyline><path d=\"M3 11V9a4 4 0 0 1 4-4h14\"></path><polyline points=\"7 23 3 19 7 15\"></polyline><path d=\"M21 13v2a4 4 0 0 1-4 4H3\"></path></svg>\n        LECTURE REVISION\n      </span>\n      <button class=\"drawer-hud-close\" onclick=\"closeAllDrawers()\">&times;</button>\n    </div>\n\n    <!-- Target Dial Card -->\n    <div class=\"rev-card\">\n      <div class=\"rev-dial-wrap\">\n        <svg class=\"rev-dial-svg\" viewBox=\"0 0 64 64\">\n          <circle cx=\"32\" cy=\"32\" r=\"26\" stroke=\"rgba(255,255,255,0.08)\" stroke-width=\"4.5\" fill=\"none\" />\n          <circle id=\"revDialArc\" cx=\"32\" cy=\"32\" r=\"26\" stroke=\"var(--accent)\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\"\n                  stroke-dasharray=\"163.36\" stroke-dashoffset=\"163.36\" style=\"transition:stroke-dashoffset 0.4s ease;\" />\n        </svg>\n        <div class=\"rev-dial-pct\" id=\"revDialPct\">0%</div>\n      </div>\n      <div class=\"rev-card-info\">\n        <div class=\"rev-target-row\">\n          <span class=\"rev-target-title\">Today's Target</span>\n          <span class=\"rev-ratio-text\" id=\"revRatioText\">0 / 3 Done</span>\n        </div>\n        <div class=\"rev-submsg\" id=\"revSubMsg\">3 lectures left to revise before question practice</div>\n        <div class=\"rev-status-line\">\n          <span class=\"rev-active-pill\"><span class=\"rev-active-dot\"></span> Active</span>\n          <span style=\"color:var(--text-muted);\">&bull; Target: 99%ile</span>\n        </div>\n      </div>\n    </div>\n\n    <!-- Add / Update Lecture Dialog (Update Ongoing Chapter) -->\n    <div class=\"add-topic-box\" id=\"revAddBox\" style=\"gap:10px; padding:12px;\">\n      <div style=\"display:flex; justify-content:space-between; align-items:center;\">\n        <span style=\"font-size:12px; font-weight:800; color:var(--text-primary);\">Update Ongoing Chapter</span>\n        <button onclick=\"toggleRevAddBox()\" style=\"background:none; border:none; color:var(--text-muted); font-size:14px; cursor:pointer;\">&times;</button>\n      </div>\n      <div style=\"display:grid; grid-template-columns:repeat(3, 1fr); gap:6px;\">\n        <button type=\"button\" class=\"rev-subj-pill active\" id=\"rev-pill-Physics\" onclick=\"selectRevSubj('Physics')\" style=\"padding:6px 0; border-radius:999px; font-size:11px; font-weight:700; border:1px solid var(--border); background:var(--accent-grad); color:var(--accent-text); cursor:pointer;\">Physics</button>\n        <button type=\"button\" class=\"rev-subj-pill\" id=\"rev-pill-Chemistry\" onclick=\"selectRevSubj('Chemistry')\" style=\"padding:6px 0; border-radius:999px; font-size:11px; font-weight:700; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--text-muted); cursor:pointer;\">Chemistry</button>\n        <button type=\"button\" class=\"rev-subj-pill\" id=\"rev-pill-Maths\" onclick=\"selectRevSubj('Maths')\" style=\"padding:6px 0; border-radius:999px; font-size:11px; font-weight:700; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--text-muted); cursor:pointer;\">Maths</button>\n      </div>\n      <input type=\"hidden\" id=\"revInputSubj\" value=\"Physics\">\n      <div style=\"display:flex; flex-direction:column; gap:4px;\">\n        <span style=\"font-size:9.5px; font-weight:800; letter-spacing:0.06em; color:var(--text-muted); text-transform:uppercase;\">ONGOING CHAPTER NAME</span>\n        <input type=\"text\" class=\"inp-text\" id=\"revInputName\" placeholder=\"e.g. Center of Mass, GOC...\">\n      </div>\n      <div style=\"display:flex; flex-direction:column; gap:4px;\">\n        <span style=\"font-size:9.5px; font-weight:800; letter-spacing:0.06em; color:var(--text-muted); text-transform:uppercase;\">REVISION TASK / NOTE</span>\n        <input type=\"text\" class=\"inp-text\" id=\"revInputDesc\" placeholder=\"Revise class notes & illustrations\">\n      </div>\n      <div style=\"display:flex; gap:8px; margin-top:2px;\">\n        <button onclick=\"akSaveLecture()\" style=\"flex:1; background:var(--accent-grad); color:var(--accent-text); border:none; border-radius:8px; padding:8px; font-size:11.5px; font-weight:800; cursor:pointer;\">Save Chapter</button>\n        <button onclick=\"toggleRevAddBox()\" style=\"background:rgba(255,255,255,0.06); border:1px solid var(--border); color:var(--text-muted); border-radius:8px; padding:8px 12px; font-size:11px; font-weight:700; cursor:pointer;\">Cancel</button>\n      </div>\n    </div>\n\n    <div class=\"rev-sec-head\">\n      <span class=\"rev-sec-title\">ONGOING CLASS LECTURES</span>\n      <button class=\"rev-update-btn\" onclick=\"toggleRevAddBox()\">+ Update</button>\n    </div>\n\n    <div class=\"drawer-scroll-body\" id=\"revList\"></div>\n\n    <button class=\"btn-add-action\" onclick=\"toggleRevAddBox(true)\">\n      <span>+</span> Add Topic For Revision\n    </button>\n  </div>\n\n\n</div>";
    while (wrap.firstElementChild) {
      document.body.appendChild(wrap.firstElementChild);
    }

    (function() {
  // =========================================================
  // 1. ALL CONSTANTS & STATE AT TOP (No TDZ ReferenceErrors)
  // =========================================================
  const STORAGE_KEY = 'akiva_suite_clean_v6';
  const THEME_KEY = 'akiva_suite_v5_theme';
  const HUB_THEME_KEY = 'akiva_hub_slider_theme';
  const REV_KEY = 'akiva_revision_v1';

  function toLocalYMD(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  const todayStr = toLocalYMD(new Date());
  function shiftDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return toLocalYMD(d);
  }

  const defaultState = {
    tasks: [],
    backlogs: [],
    tests: []
  };

  const defaultRev = {
    doneDates: [],
    items: [
      { id: 'r_1', title: 'Physics Formula Sheet', subject: 'Physics', done: false },
      { id: 'r_2', title: 'Inorganic NCERT / Reactions', subject: 'Chemistry', done: false },
      { id: 'r_3', title: 'Maths Short Notes & Identities', subject: 'Maths', done: false }
    ]
  };

  function loadData() {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s) return JSON.parse(s);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultState));
      return defaultState;
    } catch(e) { return defaultState; }
  }
  function saveData(d) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
  }

  let state = loadData();
  let revState = defaultRev;
  try {
    const savedRev = localStorage.getItem(REV_KEY);
    if (savedRev) revState = JSON.parse(savedRev);
  } catch(e) {}

  function saveRev() {
    try { localStorage.setItem(REV_KEY, JSON.stringify(revState)); } catch(e) {}
  }

  // =========================================================
  // 24-HOUR TASK LIFESPAN & ROLLOVER TO BACKLOG (Fixes 4-5hr / Midnight Reset)
  // =========================================================
  const TASK_SPAN_MS = 24 * 60 * 60 * 1000;

  function isTaskActiveToday(t) {
    if (t.date > todayStr) return false; // Future task stays in Future until its date arrives
    if (t.date === todayStr) return true;
    // If created within last 24 hours, keep in Today's Tasks even across midnight!
    const created = t.createdAt || new Date(t.date + 'T12:00:00').getTime();
    return (Date.now() - created) < TASK_SPAN_MS;
  }

  function rolloverExpiredTasks() {
    let changed = false;
    const now = Date.now();
    const keep = [];
    (state.tasks || []).forEach(t => {
      if (!t.createdAt) {
        t.createdAt = (t.date === todayStr) ? now : new Date(t.date + 'T12:00:00').getTime();
        changed = true;
      }
      const age = now - t.createdAt;
      // Only roll over AFTER full 24 hours AND date has passed
      if (t.date < todayStr && age >= TASK_SPAN_MS) {
        if (!t.done) {
          state.backlogs = state.backlogs || [];
          if (!state.backlogs.some(b => b.id === 'b_' + t.id || b.title === t.title)) {
            state.backlogs.unshift({
              id: 'b_' + t.id,
              title: t.title,
              path: t.path || `${t.subject} >> Missed`,
              subject: t.subject || 'Physics',
              missedDays: t.date,
              date: t.date
            });
          }
        }
        changed = true;
      } else {
        keep.push(t);
      }
    });
    if (changed) {
      state.tasks = keep;
      saveData(state);
    }
  }

  function getTaskTimeLeft(t) {
    const created = t.createdAt || Date.now();
    const hrs = Math.max(1, Math.ceil((created + TASK_SPAN_MS - Date.now()) / 3600000));
    return `${hrs} hrs`;
  }


  rolloverExpiredTasks();

  let activeWidget = 'task';
  let activeHubTheme = 'auto';
  let taskFilter = 'today';
  let subjFilter = 'All';
  let selectedCalDate = null;
  let futureFilterDate = null;
  let editingFutureId = null;

  let timerSeconds = 50 * 60;
  let timerInterval = null;
  let isTimerRunning = false;

  // =========================================================
  // 2. ANIMAL-AESTHETIC 8 DAILY THEME ENGINE
  // =========================================================
  const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const dayLabels = {
    mon: '🐺 WOLF • FROST STEEL & EMBER',
    tue: '🦈 SHARK • PELAGIC STEEL & SONAR',
    wed: '🦉 OWL • NOCTURNE LIBRARY',
    thu: '🐉 VIPER • JADE CANOPY & COPPER',
    fri: '🦁 LION • SOVEREIGN GOLD & SAPPHIRE',
    sat: '🦅 HAWK • STEALTH TELEMETRY',
    sun: '🐋 WHALE • ABYSSAL MOONLIGHT',
    fox: '🦊 FOX • KYOTO CEDAR & MOSS'
  };
  const railAnimalLabels = {
    mon: '🐺 WOLF',
    tue: '🦈 SHARK',
    wed: '🦉 OWL',
    thu: '🐉 VIPER',
    fri: '🦁 LION',
    sat: '🦅 HAWK',
    sun: '🐋 WHALE',
    fox: '🦊 FOX'
  };
  const animalOrder = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'fox'];

  window.cycleAnimalTheme = function() {
    const cur = document.body.getAttribute('data-theme') || 'wed';
    const next = animalOrder[(animalOrder.indexOf(cur) + 1) % animalOrder.length];
    window.applyTheme(next);
  };

  const themeIconPacks = {
    mon: { animal: '🐺', task: '⚔️', radar: '🎯', future: '⚡', backlog: '🔥', revision: '🐺' },
    tue: { animal: '🦈', task: '📋', radar: '📡', future: '🌊', backlog: '⚓', revision: '🌀' },
    wed: { animal: '🦉', task: '📜', radar: '🔭', future: '✨', backlog: '🕯️', revision: '📖' },
    thu: { animal: '🐉', task: '🌿', radar: '🧭', future: '🌱', backlog: '🍃', revision: '♻️' },
    fri: { animal: '🦁', task: '👑', radar: '⏱️', future: '☀️', backlog: '⏳', revision: '🏅' },
    sat: { animal: '🦅', task: '📑', radar: '🛰️', future: '🚀', backlog: '⚠️', revision: '⚙️' },
    sun: { animal: '🐋', task: '📘', radar: '🌙', future: '🪐', backlog: '🫧', revision: '🌊' },
    fox: { animal: '🦊', task: '🎋', radar: '⛩️', future: '🏮', backlog: '🍂', revision: '🍵' }
  };

  window.applyTheme = function(themeId) {
    document.body.setAttribute('data-theme', themeId);
    try { localStorage.setItem(THEME_KEY, themeId); } catch(e) {}

    document.querySelectorAll('.theme-pill-btn').forEach(btn => {
      const oc = btn.getAttribute('onclick') || '';
      btn.classList.toggle('active', oc.includes(`'${themeId}'`));
    });

    const badge = document.getElementById('activeThemeBadge');
    if (badge && dayLabels[themeId]) badge.textContent = dayLabels[themeId];
    const railPill = document.getElementById('railDayPill');
    if (railPill) railPill.textContent = railAnimalLabels[themeId] || themeId.toUpperCase();

    const pack = themeIconPacks[themeId] || themeIconPacks.wed;
    const setIco = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setIco('logoAnimalBadge', pack.animal);
    setIco('dock-ico-task', pack.task);
    setIco('dock-ico-radar', pack.radar);
    setIco('dock-ico-future', pack.future);
    setIco('dock-ico-backlog', pack.backlog);
    setIco('dock-ico-revision', pack.revision);
  };

  window.enableAutoDayTheme = function() {
    const dayIdx = new Date().getDay();
    const autoTheme = dayNames[dayIdx] || 'wed';
    try { localStorage.removeItem(THEME_KEY); } catch(e) {}
    window.applyTheme(autoTheme);
  };

  // =========================================================
  // 3. SLIDING LOGO HUB (AUTO + 3 THEMES & TIMER)
  // =========================================================
  window.setHubTheme = function(theme) {
    activeHubTheme = theme;
    const resolved = 'sync';
    const hub = document.getElementById('drawer-hub');
    if (hub) {
      hub.classList.remove('hub-theme-sync', 'hub-theme-cyber', 'hub-theme-ember', 'hub-theme-quantum');
      hub.classList.add(`hub-theme-${resolved}`);
    }
    const btnAuto = document.getElementById('btn-htheme-auto');
    if (btnAuto) btnAuto.classList.toggle('active', theme === 'auto');
    const bCyber = document.getElementById('btn-htheme-cyber');
    if (bCyber) bCyber.classList.toggle('active', theme === 'cyber');
    const bEmber = document.getElementById('btn-htheme-ember');
    if (bEmber) bEmber.classList.toggle('active', theme === 'ember');
    const bQuant = document.getElementById('btn-htheme-quantum');
    if (bQuant) bQuant.classList.toggle('active', theme === 'quantum');

    try { localStorage.setItem(HUB_THEME_KEY, theme); } catch(e) {}
  };

  window.toggleLogoHub = function() {
    if (activeWidget === 'hub') {
      render();
  window.closeAllDrawers();
    } else {
      window.openWidget('hub');
    }
  };

  function updateHubClock() {
    const el = document.getElementById('hubLiveClock');
    if (!el) return;
    const now = new Date();
    const tStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    el.textContent = `${tStr} IST • LIVE DESK`;
  }

  function updateDeskClock() {
    const el = document.getElementById('deskTimeTitle');
    if (!el) return;
    const now = new Date();
    const hrs = now.getHours();
    let period = 'MORNING DESK';
    if (hrs >= 12 && hrs < 17) period = 'AFTERNOON DESK';
    else if (hrs >= 17 && hrs < 21) period = 'EVENING DESK';
    else if (hrs >= 21 || hrs < 5) period = 'NIGHT DESK';
    const tStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    el.textContent = `${period} • ${tStr}`;
  }

  function updateTimerDisplay() {
    const disp = document.getElementById('hubTimerDisplay');
    if (!disp) return;
    const m = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
    const s = (timerSeconds % 60).toString().padStart(2, '0');
    disp.textContent = `${m}:${s}`;
  }

  window.toggleHubTimer = function() {
    const btn = document.getElementById('hubTimerToggleBtn');
    if (isTimerRunning) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      if (btn) btn.textContent = '▶ Resume';
    } else {
      isTimerRunning = true;
      if (btn) btn.textContent = '⏸ Pause';
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isTimerRunning = false;
          if (btn) btn.textContent = '▶ Start Focus';
        }
      }, 1000);
    }
  };

  window.resetHubTimer = function() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerSeconds = 50 * 60;
    updateTimerDisplay();
    const btn = document.getElementById('hubTimerToggleBtn');
    if (btn) btn.textContent = '▶ Start Focus';
  };

  // =========================================================
  // 4. DOCK & DRAWER NAVIGATION
  // =========================================================
  window.toggleActiveWidget = function(widgetName) {
    if (activeWidget === widgetName) {
      render();
  window.closeAllDrawers();
    } else {
      window.openWidget(widgetName);
    }
  };

  window.openWidget = function(widgetName) {
    if (window.innerWidth <= 768 && window.setMobileRailOpen) window.setMobileRailOpen(true);
    activeWidget = widgetName;
    const map = {
      task: ['dock-btn-task', 'drawer-task'],
      radar: ['dock-btn-radar', 'drawer-radar'],
      future: ['dock-btn-future', 'drawer-future'],
      backlog: ['dock-btn-backlog', 'drawer-backlog'],
      revision: ['dock-btn-revision', 'drawer-revision']
    };
    Object.keys(map).forEach(k => {
      const btn = document.getElementById(map[k][0]);
      const drw = document.getElementById(map[k][1]);
      if (btn) btn.classList.toggle('active', widgetName === k);
      if (drw) drw.style.display = (widgetName === k) ? 'flex' : 'none';
    });
    const hub = document.getElementById('drawer-hub');
    if (hub) hub.style.display = (widgetName === 'hub') ? 'flex' : 'none';
    render();
  };

  window.closeAllDrawers = function() {
    activeWidget = null;
    ['dock-btn-task', 'dock-btn-radar', 'dock-btn-future', 'dock-btn-backlog', 'dock-btn-revision'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active');
    });
    ['drawer-hub', 'drawer-task', 'drawer-radar', 'drawer-future', 'drawer-backlog', 'drawer-revision'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  };

  // =========================================================
  // 5. WIDGET 1: TODAY'S TASKS
  // =========================================================
  window.setTaskViewFilter = function(filter) {
    taskFilter = filter;
    document.getElementById('filter-btn-today').classList.toggle('active', filter === 'today');
    document.getElementById('filter-btn-completed').classList.toggle('active', filter === 'completed');
    renderTasks();
  };

  window.setSubjFilter = function(subj) {
    subjFilter = subj;
    document.querySelectorAll('#drawer-task .subj-chip').forEach(el => {
      el.classList.toggle('active', el.textContent.trim() === subj);
    });
    renderTasks();
  };

  window.toggleTaskDone = function(id) {
    const t = state.tasks.find(x => x.id === id);
    if (t) {
      t.done = !t.done;
      saveData(state);
      render();
    }
  };

  window.cycleTaskMode = function(id) {
    const t = state.tasks.find(x => x.id === id);
    if (t) {
      const cycle = { 'L': 'P', 'P': 'R', 'R': 'L' };
      t.mode = cycle[t.mode] || 'L';
      saveData(state);
      render();
    }
  };

  window.deleteTask = function(id) {
    state.tasks = state.tasks.filter(x => x.id !== id);
    saveData(state);
    render();
  };

  window.toggleTaskAddBox = function() {
    const box = document.getElementById('taskAddBox');
    const show = box.style.display === 'flex';
    box.style.display = show ? 'none' : 'flex';
    if (!show) {
      const inp = document.getElementById('newTaskTitleInp');
      inp.value = '';
      inp.focus();
    }
  };

  window.saveNewTask = function() {
    const inp = document.getElementById('newTaskTitleInp');
    const subjSel = document.getElementById('newTaskSubjSel');
    const modeSel = document.getElementById('newTaskModeSel');
    const title = inp ? inp.value.trim() : '';
    if (!title) return;
    const subj = subjSel ? subjSel.value : 'Physics';
    const mode = modeSel ? modeSel.value : 'L';
    state.tasks.unshift({
      id: 't_' + Date.now(),
      title: title,
      path: `${subj} >> Topic`,
      subject: subj,
      mode: mode,
      exam: 'JEE Mains + Adv',
      timeLeft: '24 hrs',
      done: false,
      date: todayStr,
      createdAt: Date.now()
    });
    saveData(state);
    window.toggleTaskAddBox();
    render();
  };

  function renderTasks() {
    const container = document.getElementById('taskListContainer');
    if (!container) return;

    let list = state.tasks.filter(isTaskActiveToday);
    if (taskFilter === 'today') list = list.filter(t => !t.done);
    else if (taskFilter === 'completed') list = list.filter(t => t.done);

    if (subjFilter !== 'All') {
      list = list.filter(t => t.subject.toLowerCase() === subjFilter.toLowerCase());
    }

    if (list.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:24px 10px; color:var(--text-muted); font-size:12px;">${taskFilter === 'completed' ? 'No completed tasks yet. Check off a task to see it here!' : 'No tasks pending for today. Click "+ Add Topic For Today" below!'}</div>`;
      return;
    }

    container.innerHTML = list.map(t => `
      <div class="task-card-item ${t.done ? 'done' : ''}">
        <div class="task-row-top">
          <div class="task-circle-check" onclick="toggleTaskDone('${t.id}')"></div>
          <div class="task-meta-col">
            <div class="task-title-text" onclick="toggleTaskDone('${t.id}')">${t.title}</div>
            <div class="task-topic-path">${t.path}</div>
          </div>
          <button class="task-del-btn" onclick="deleteTask('${t.id}')" title="Delete Task">&times;</button>
        </div>
        <div class="task-row-bottom">
          <div class="mode-pill-group">
            <span>Mode:</span>
            <span class="mode-badge ${t.mode === 'L' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">L</span>
            <span class="mode-badge ${t.mode === 'P' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">P</span>
            <span class="mode-badge ${t.mode === 'R' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">R</span>
          </div>
          <span class="exam-badge">${t.exam}</span>
          <span class="time-left-badge">⏱️ ${getTaskTimeLeft(t)}</span>
        </div>
      </div>
    `).join('');
  }

  // =========================================================
  // 6. WIDGET 2: INTERACTIVE TEST RADAR & CALENDAR
  // =========================================================
  window.selectCalDate = function(dateStr) {
    selectedCalDate = (selectedCalDate === dateStr) ? null : dateStr;
    const dateInp = document.getElementById('newTestDateInp');
    if (dateInp && selectedCalDate) dateInp.value = selectedCalDate;
    renderRadar();
  };

  window.toggleTestAddBox = function() {
    const box = document.getElementById('testAddBox');
    const show = box.style.display === 'flex';
    box.style.display = show ? 'none' : 'flex';
    if (!show) {
      document.getElementById('newTestSyllabusInp').value = '';
      const dateInp = document.getElementById('newTestDateInp');
      if (dateInp && !dateInp.value) dateInp.value = selectedCalDate || shiftDate(2);
      document.getElementById('newTestNameInp').focus();
    }
  };

  window.saveNewTest = function() {
    const name = document.getElementById('newTestNameInp').value.trim();
    const date = document.getElementById('newTestDateInp').value || shiftDate(2);
    const subject = document.getElementById('newTestSubjSel').value || 'Combine';
    const pattern = document.getElementById('newTestPatternSel').value;
    const syllabus = document.getElementById('newTestSyllabusInp').value.trim() || 'Full Syllabus';
    if (!name) return;

    const diffDays = Math.ceil((new Date(date) - new Date(todayStr)) / 86400000);
    const badge = diffDays === 0 ? 'Today!' : (diffDays > 0 ? `in ${diffDays}d` : `${Math.abs(diffDays)}d ago`);
    const badgeClass = diffDays <= 3 ? 'badge-amber' : (diffDays <= 7 ? 'badge-blue' : 'badge-rose');

    state.tests.push({ id: Date.now(), name, subject, pattern, date, syllabus, badge, badgeClass });
    state.tests.sort((a, b) => a.date.localeCompare(b.date));
    saveData(state);
    window.toggleTestAddBox();
    renderRadar();
  };

  window.deleteTest = function(id) {
    state.tests = state.tests.filter(t => t.id !== id);
    saveData(state);
    renderRadar();
  };

  let calViewYear = new Date().getFullYear();
  let calViewMonth = new Date().getMonth();

  window.shiftCalMonth = function(delta) {
    calViewMonth += delta;
    if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
    else if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
    renderRadar();
  };

  function renderRadar() {
    const grid = document.getElementById('radarCalGrid');
    if (grid) {
      const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const mName = `${monthNames[calViewMonth]} ${calViewYear}`;
      const lbl = document.getElementById('calMonthLbl');
      if (lbl) lbl.textContent = mName;
      const hudTitle = document.getElementById('radarHudMonthTitle');
      if (hudTitle) hudTitle.textContent = `TEST RADAR • ${mName.toUpperCase()}`;

      const firstWeekday = new Date(calViewYear, calViewMonth, 1).getDay(); // 0=Su .. 6=Sa
      const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
      const prevMonthDays = new Date(calViewYear, calViewMonth, 0).getDate();
      const testDatesSet = new Set(state.tests.map(t => t.date));

      let html = '';
      for (let i = firstWeekday - 1; i >= 0; i--) {
        html += `<span class="cal-cell muted">${prevMonthDays - i}</span>`;
      }
      for (let d = 1; d <= daysInMonth; d++) {
        const dStr = `${calViewYear}-${String(calViewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        let cls = 'cal-cell';
        if (dStr === todayStr) cls += ' today';
        if (testDatesSet.has(dStr)) cls += ' test-day';
        const style = selectedCalDate === dStr ? 'outline:2px solid var(--accent); color:#fff;' : '';
        html += `<span class="${cls}" style="${style}" onclick="selectCalDate('${dStr}')">${d}</span>`;
      }
      const totalCells = firstWeekday + daysInMonth;
      const trailing = (7 - (totalCells % 7)) % 7;
      for (let t = 1; t <= trailing; t++) {
        html += `<span class="cal-cell muted">${t}</span>`;
      }
      grid.innerHTML = html;
    }

    const cardsContainer = document.getElementById('radarCardsContainer');
    if (cardsContainer) {
      const visibleTests = selectedCalDate ? state.tests.filter(t => t.date === selectedCalDate) : state.tests;
      if (visibleTests.length === 0) {
        cardsContainer.innerHTML = `<div style="text-align:center; padding:18px; color:var(--text-muted); font-size:11.5px;">No tests on ${selectedCalDate || 'schedule'}. Click "+ Add Upcoming Test" below!</div>`;
      } else {
        cardsContainer.innerHTML = visibleTests.map(test => {
          const rawSubj = (test.subject || '').toLowerCase();
          const nLow = (test.name || '').toLowerCase();
          let subjKey = 'combine';
          if (rawSubj === 'physics' || nLow.includes('phy')) subjKey = 'physics';
          else if (rawSubj === 'chemistry' || nLow.includes('chem')) subjKey = 'chemistry';
          else if (rawSubj === 'maths' || rawSubj === 'math' || nLow.includes('math')) subjKey = 'maths';
          const subjLabel = subjKey.charAt(0).toUpperCase() + subjKey.slice(1);
          return `
          <div class="radar-test-card subj-${subjKey}">
            <div class="radar-card-head">
              <div style="display:flex; align-items:center; gap:6px; min-width:0;">
                <span class="subj-tag-pill subj-tag-${subjKey}">${subjLabel}</span>
                <span class="radar-card-name" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${test.name}</span>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                <span class="radar-badge-pill ${test.badgeClass}">${test.badge}</span>
                <button class="task-del-btn" style="opacity:0.6;" onclick="deleteTest(${test.id})" title="Delete Test">&times;</button>
              </div>
            </div>
            <div class="radar-card-meta">
              <span>${test.pattern} &bull; ${test.syllabus}</span>
              <span style="font-family:'JetBrains Mono', monospace; color:var(--flame); font-weight:700;">${test.date}</span>
            </div>
          </div>
        `;}).join('');
      }
    }
  }

  // =========================================================
  // 7. WIDGET 3: FUTURE TASKS PLANNER
  // =========================================================
  window.jumpFutureDays = function(days) {
    const picker = document.getElementById('futureDatePicker');
    if (days === 0) {
      futureFilterDate = null;
      if (picker) picker.value = '';
    } else {
      futureFilterDate = shiftDate(days);
      if (picker) picker.value = futureFilterDate;
    }
    renderFutureTasks();
  };

  window.onFutureDateChange = function() {
    const picker = document.getElementById('futureDatePicker');
    futureFilterDate = picker && picker.value ? picker.value : null;
    renderFutureTasks();
  };

  window.toggleFutureAddBox = function(editId) {
    const box = document.getElementById('futureAddBox');
    const isVisible = box.style.display === 'flex';
    if (isVisible && !editId) {
      box.style.display = 'none';
      editingFutureId = null;
      return;
    }
    box.style.display = 'flex';
    editingFutureId = editId || null;
    if (editId) {
      const t = state.tasks.find(x => x.id === editId);
      if (t) {
        document.getElementById('newFutureTitleInp').value = t.title;
        document.getElementById('newFutureDateInp').value = t.date;
        document.getElementById('newFutureSubjSel').value = t.subject;
        document.getElementById('newFutureModeSel').value = t.mode;
      }
    } else {
      document.getElementById('newFutureTitleInp').value = '';
      document.getElementById('newFutureDateInp').value = futureFilterDate || shiftDate(1);
    }
    document.getElementById('newFutureTitleInp').focus();
  };

  window.saveFutureTask = function() {
    const title = document.getElementById('newFutureTitleInp').value.trim();
    const date = document.getElementById('newFutureDateInp').value || shiftDate(1);
    const subj = document.getElementById('newFutureSubjSel').value;
    const mode = document.getElementById('newFutureModeSel').value;
    if (!title) return;

    if (editingFutureId) {
      const t = state.tasks.find(x => x.id === editingFutureId);
      if (t) {
        t.title = title;
        t.date = date;
        t.subject = subj;
        t.path = `${subj} >> Planned`;
        t.mode = mode;
      }
      editingFutureId = null;
    } else {
      state.tasks.push({
        id: 'ft_' + Date.now(),
        title,
        path: `${subj} >> Planned`,
        subject: subj,
        mode,
        exam: 'JEE Mains + Adv',
        timeLeft: date,
        done: false,
        date
      });
    }
    saveData(state);
    document.getElementById('futureAddBox').style.display = 'none';
    render();
  };

  function renderFutureTasks() {
    const container = document.getElementById('futureTasksContainer');
    const badge = document.getElementById('dock-future-badge');
    const allFuture = state.tasks.filter(t => t.date > todayStr);

    if (badge) {
      badge.textContent = allFuture.length;
      badge.style.display = allFuture.length > 0 ? 'grid' : 'none';
    }
    if (!container) return;

    const list = futureFilterDate
      ? allFuture.filter(t => t.date === futureFilterDate)
      : allFuture.sort((a, b) => a.date.localeCompare(b.date));

    if (list.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:24px 10px; color:var(--text-muted); font-size:12px;">No future tasks planned${futureFilterDate ? ' for ' + futureFilterDate : ''}. Click "+ Plan Future Task" below!</div>`;
      return;
    }

    container.innerHTML = list.map(t => `
      <div class="task-card-item">
        <div class="task-row-top">
          <div class="task-meta-col">
            <div class="task-title-text">${t.title}</div>
            <div class="task-topic-path">${t.path} &bull; <span style="color:var(--accent);">${t.date}</span></div>
          </div>
          <button class="task-del-btn" style="opacity:0.7; font-size:11px; margin-right:4px;" onclick="toggleFutureAddBox('${t.id}')" title="Edit Task">✏️</button>
          <button class="task-del-btn" onclick="deleteTask('${t.id}')" title="Delete Task">&times;</button>
        </div>
        <div class="task-row-bottom">
          <div class="mode-pill-group">
            <span>Mode:</span>
            <span class="mode-badge ${t.mode === 'L' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">L</span>
            <span class="mode-badge ${t.mode === 'P' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">P</span>
            <span class="mode-badge ${t.mode === 'R' ? 'active' : ''}" onclick="cycleTaskMode('${t.id}')">R</span>
          </div>
          <span class="exam-badge">${t.exam}</span>
        </div>
      </div>
    `).join('');
  }

  // =========================================================
  // 8. WIDGET 4: BACKLOGS RECOVERY
  // =========================================================
  window.rescueBacklogToToday = function(id) {
    const idx = state.backlogs.findIndex(x => x.id === id);
    if (idx !== -1) {
      const item = state.backlogs.splice(idx, 1)[0];
      state.tasks.unshift({
        id: 't_rescued_' + Date.now(),
        title: item.title,
        path: item.path,
        subject: item.subject,
        mode: 'R',
        exam: 'JEE Mains + Adv',
        timeLeft: '24 hrs',
        done: false,
        date: todayStr,
        createdAt: Date.now()
      });
      saveData(state);
      render();
    }
  };

  window.rescueAllBacklogs = function() {
    while (state.backlogs.length > 0) {
      const item = state.backlogs.shift();
      state.tasks.unshift({
        id: 't_rescued_' + Date.now() + Math.random(),
        title: item.title,
        path: item.path,
        subject: item.subject,
        mode: 'R',
        exam: 'JEE Mains + Adv',
        timeLeft: '24 hrs',
        done: false,
        date: todayStr
      });
    }
    saveData(state);
    render();
  };

  window.toggleBacklogAddBox = function() {
    const box = document.getElementById('backlogAddBox');
    const show = box.style.display === 'flex';
    box.style.display = show ? 'none' : 'flex';
    if (!show) {
      const inp = document.getElementById('newBacklogTitleInp');
      inp.value = '';
      inp.focus();
    }
  };

  window.saveNewBacklog = function() {
    const inp = document.getElementById('newBacklogTitleInp');
    const subjSel = document.getElementById('newBacklogSubjSel');
    const daysSel = document.getElementById('newBacklogDaysAgoSel');
    const title = inp ? inp.value.trim() : '';
    if (!title) return;
    const subj = subjSel ? subjSel.value : 'Physics';
    const daysAgo = daysSel ? daysSel.value : '1';
    state.backlogs.unshift({
      id: 'b_' + Date.now(),
      title: title,
      path: `${subj} >> Backlog`,
      subject: subj,
      missedDays: `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`,
      date: shiftDate(-parseInt(daysAgo))
    });
    saveData(state);
    window.toggleBacklogAddBox();
    render();
  };

  function renderBacklogs() {
    const container = document.getElementById('backlogItemsContainer');
    const countDisplay = document.getElementById('backlogTotalDisplay');
    const dockBadge = document.getElementById('dock-backlog-badge');
    const rescueBar = document.getElementById('rescueAllBar');
    const total = state.backlogs.length;

    if (countDisplay) countDisplay.textContent = total;
    if (dockBadge) {
      dockBadge.textContent = total;
      dockBadge.style.display = total > 0 ? 'grid' : 'none';
    }
    if (rescueBar) rescueBar.style.display = total > 0 ? 'flex' : 'none';
    if (!container) return;

    if (total === 0) {
      container.innerHTML = `<div class="zero-backlog-card"><div class="fox-emoji">🦊</div><div class="zero-h">No Backlogs Found!</div><div class="zero-p">You are completely up to date with self-study targets. Keep this momentum for 99%ile!</div></div>`;
      return;
    }

    container.innerHTML = state.backlogs.map(b => `
      <div class="backlog-item-card">
        <div class="backlog-meta-left">
          <div class="backlog-title">${b.title}</div>
          <div class="backlog-sub-row"><span>${b.subject}</span><span>&bull;</span><span style="color:#f59e0b;">${b.missedDays}</span></div>
        </div>
        <button class="btn-rescue-today" onclick="rescueBacklogToToday('${b.id}')">+ Today</button>
      </div>
    `).join('');
  }

  // =========================================================
  // 9. WIDGET 5: COACHING LECTURE REVISION
  // =========================================================
  const REV_CIRC = 163.36;
  const defaultCoachingRev = [];
  let coachingRevData = defaultCoachingRev;
  try {
    const saved = localStorage.getItem('akiva_coaching_revision_v2');
    if (saved) coachingRevData = JSON.parse(saved);
    else localStorage.setItem('akiva_coaching_revision_v2', JSON.stringify(coachingRevData));
  } catch(e) {}

  function saveCoachingRev() {
    try { localStorage.setItem('akiva_coaching_revision_v2', JSON.stringify(coachingRevData)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
  }

  window.akToggleDone = function(id) {
    const it = coachingRevData.find(x => x.id === id);
    if (it) {
      it.done = !it.done;
      saveCoachingRev();
      renderRevision();
    if (typeof renderHubWidgets === "function") renderHubWidgets();
    }
  };

  window.akDeleteLecture = function(id) {
    coachingRevData = coachingRevData.filter(x => x.id !== id);
    saveCoachingRev();
    renderRevision();
    if (typeof renderHubWidgets === "function") renderHubWidgets();
  };

  window.selectRevSubj = function(subj) {
    document.getElementById('revInputSubj').value = subj;
    ['Physics', 'Chemistry', 'Maths'].forEach(s => {
      const p = document.getElementById('rev-pill-' + s);
      if (!p) return;
      const active = (s === subj);
      p.style.background = active ? 'var(--accent-grad)' : 'rgba(255,255,255,0.04)';
      p.style.color = active ? 'var(--accent-text)' : 'var(--text-muted)';
    });
  };

  window.toggleRevAddBox = function(forceOpen) {
    const box = document.getElementById('revAddBox');
    const show = forceOpen === true ? false : (box.style.display === 'flex');
    box.style.display = show ? 'none' : 'flex';
    if (!show) {
      document.getElementById('revInputName').value = '';
      document.getElementById('revInputDesc').value = '';
      document.getElementById('revInputName').focus();
    }
  };

  window.akSaveLecture = function() {
    const inp = document.getElementById('revInputName');
    const descInp = document.getElementById('revInputDesc');
    const subj = document.getElementById('revInputSubj').value;
    if (!inp.value.trim()) return;
    coachingRevData.push({
      id: 'r_' + Date.now(),
      title: inp.value.trim(),
      subject: subj,
      desc: (descInp && descInp.value.trim()) || 'Revise notes & illustrations',
      done: false
    });
    saveCoachingRev();
    document.getElementById('revAddBox').style.display = 'none';
    renderRevision();
    if (typeof renderHubWidgets === "function") renderHubWidgets();
  };

  function renderRevision() {
    const list = document.getElementById('revList');
    if (!list) return;
    const total = coachingRevData.length;
    const done = coachingRevData.filter(d => d.done).length;
    const left = total - done;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const arc = document.getElementById('revDialArc');
    if (arc) arc.style.strokeDashoffset = REV_CIRC - (REV_CIRC * pct / 100);
    const pctEl = document.getElementById('revDialPct');
    if (pctEl) pctEl.textContent = pct + '%';
    const ratioEl = document.getElementById('revRatioText');
    if (ratioEl) ratioEl.textContent = `${done} / ${total} Done`;
    const subEl = document.getElementById('revSubMsg');
    if (subEl) {
      subEl.textContent = left === 0 && total > 0
        ? 'All lectures revised! Ready for questions ⚡'
        : `${left} lecture${left === 1 ? '' : 's'} left to revise before question practice`;
    }

    const dockBadge = document.getElementById('dock-rev-badge');
    if (dockBadge) {
      dockBadge.textContent = left === 0 && total > 0 ? '✓' : left;
      dockBadge.style.background = left === 0 && total > 0 ? '#10b981' : '#f59e0b';
    }

    if (coachingRevData.length === 0) {
      list.innerHTML = '<div style="text-align:center; padding:22px 10px; color:var(--text-muted); font-size:11.5px;">No lectures added yet. Click "+ Add Topic For Revision" below!</div>';
      return;
    }
    list.innerHTML = coachingRevData.map(item => {
      const sc = item.subject === 'Chemistry' ? 'subj-chem' : (item.subject === 'Maths' ? 'subj-math' : 'subj-phy');
      return `
        <div class="rev-item-row">
          <label class="rev-item-left">
            <input type="checkbox" class="rev-round-check" ${item.done ? 'checked' : ''} onchange="akToggleDone('${item.id}')">
            <div class="rev-text-wrap">
              <div class="rev-name">${item.title}</div>
              <div class="rev-desc">${item.desc}</div>
            </div>
          </label>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="rev-subj-tag ${sc}">${item.subject}</span>
            <button class="task-del-btn" onclick="akDeleteLecture('${item.id}')" title="Delete">&times;</button>
          </div>
        </div>
      `;
    }).join('');
  }



  // =========================================================
  // LIVE DATE-BASED STREAK ENGINE (Starts at Day 8)
  // =========================================================
  const STREAK_KEY = 'akiva_streak_live_v3';
  const yesterdayStr = shiftDate(-1);

  let streakState = {
    streak: 8,
    bestStreak: 8,
    lastActiveDate: yesterdayStr,
    activeDates: []
  };
  try {
    const savedSt = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null');
    if (savedSt && typeof savedSt.streak === 'number') {
      streakState = savedSt;
      // If user missed yesterday AND hasn't logged today yet (streak broken > 1 day gap)
      if (streakState.lastActiveDate !== todayStr && streakState.lastActiveDate !== yesterdayStr) {
        streakState.streak = 0;
      }
    }
  } catch(e) {}

  function saveStreak() {
    try { localStorage.setItem(STREAK_KEY, JSON.stringify(streakState)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
  }

  window.recordDailyActivity = function() {
    if (streakState.lastActiveDate !== todayStr) {
      if (streakState.lastActiveDate === yesterdayStr) {
        streakState.streak = (streakState.streak || 0) + 1;
      } else if (!streakState.lastActiveDate || streakState.streak === 0) {
        streakState.streak = 1;
      } else {
        streakState.streak = 1;
      }
      streakState.lastActiveDate = todayStr;
    }
    if (!Array.isArray(streakState.activeDates)) streakState.activeDates = [];
    if (!streakState.activeDates.includes(todayStr)) {
      streakState.activeDates.push(todayStr);
    }
    streakState.bestStreak = Math.max(streakState.bestStreak || 0, streakState.streak);
    saveStreak();
    // Automatically light Today's cell with 🔥 Fire upon any widget interaction
    if (typeof hmLevels !== 'undefined' && hmLevels[todayIdx] !== 3) {
      hmLevels[todayIdx] = 3;
      try { localStorage.setItem(HM_KEY, JSON.stringify(hmLevels)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
    }
    renderStreakUI();
  };



  window.stepStreak = function(delta) {
    const next = Math.max(0, Math.min(365, (streakState.streak || 0) + delta));
    streakState.streak = next;
    streakState.bestStreak = Math.max(streakState.bestStreak || 0, next);
    streakState.lastActiveDate = todayStr;
    saveStreak();
    renderStreakUI();
  };

  window.editStreakDays = function() {
    const val = prompt('Set current streak days (e.g. 8):', streakState.streak || 8);
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0 && num <= 365) {
      streakState.streak = num;
      streakState.bestStreak = Math.max(streakState.bestStreak || 0, num);
      streakState.lastActiveDate = todayStr;
      saveStreak();
      render();
    }
  };

  window.resetStreakToDay8 = function() {
    streakState = { streak: 0, bestStreak: streakState.bestStreak || 0, lastActiveDate: yesterdayStr, activeDates: [] };
    saveStreak();
    hmDateMap = {};
    sprintDates.forEach(dStr => { if (dStr < todayStr) hmDateMap[dStr] = 2; });
    saveHmMap();
    render();
  };

  function renderStreakUI() {
    const s = streakState.streak || 0;
    const b = Math.max(streakState.bestStreak || 0, s);
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('heroStreakDisplay', `🔥 ${s} DAYS`);
    setTxt('railFlameTxt', `${s}d`);
    setTxt('hubProfileStreak', `🔥 ${s} Days Active Streak`);
    setTxt('hmStreakFire', `🔥 ${s}d`);
    setTxt('hmBestStreak', `${b}d`);
    const stickyBtn = document.getElementById('pullStickyBtn');
    if (stickyBtn) {
      const pulled = (streakState.lastActiveDate === todayStr && hmDateMap[todayStr] === 3);
      if (pulled) {
        stickyBtn.innerHTML = '<span>🔥</span> Sticky Pulled Today &bull; Productive! (Undo)';
        stickyBtn.style.borderStyle = 'solid';
        stickyBtn.style.background = 'var(--accent-grad)';
        stickyBtn.style.color = 'var(--accent-text)';
        stickyBtn.style.borderColor = 'transparent';
      } else {
        stickyBtn.innerHTML = '<span>🗒️</span> Pull Today\'s Sticky (Mark Productive)';
        stickyBtn.style.borderStyle = 'dashed';
        stickyBtn.style.background = 'var(--complement-dim)';
        stickyBtn.style.color = 'var(--complement)';
        stickyBtn.style.borderColor = 'var(--complement-border)';
      }
    }
  }

  // =========================================================
  // 11. HUB COCKPIT: PCM CALCULATOR, HEATMAP & SCOREBOARD
  // =========================================================
  const PCM_KEY = 'akiva_pcm_questions_v1';
  let pcmState = { date: todayStr, aim: 30, Phy: 0, Chem: 0, Math: 0, focusMins: 390 };
  try {
    const savedPcm = JSON.parse(localStorage.getItem(PCM_KEY) || 'null');
    if (savedPcm && savedPcm.date === todayStr) pcmState = savedPcm;
    else if (savedPcm && savedPcm.aim) pcmState.aim = savedPcm.aim;
  } catch(e) {}

  const HM_KEY = 'akiva_sprint_datemap_v1';
  const SPRINT_CFG_KEY = 'akiva_sprint_cfg_v1';

  function getCurrentMonthBounds() {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const first = new Date(y, m, 1);
    const last = new Date(y, m + 1, 0);
    return { start: toLocalYMD(first), end: toLocalYMD(last) };
  }

  let sprintCfg = getCurrentMonthBounds();
  try {
    const savedCfg = JSON.parse(localStorage.getItem(SPRINT_CFG_KEY) || 'null');
    if (savedCfg && savedCfg.start && savedCfg.end) {
      // Auto-roll forward if saved target has already expired!
      if (todayStr > savedCfg.end) {
        sprintCfg = getCurrentMonthBounds();
        localStorage.setItem(SPRINT_CFG_KEY, JSON.stringify(sprintCfg));
      } else {
        sprintCfg = savedCfg;
      }
    }
  } catch(e) {}

  let sprintDates = [];
  let SPRINT_DAYS = 31;
  let todayIdx = 0;

  function rebuildSprintDates() {
    sprintDates = [];
    let cur = new Date(sprintCfg.start + 'T00:00:00');
    const end = new Date(sprintCfg.end + 'T00:00:00');
    if (cur > end) { sprintCfg = getCurrentMonthBounds(); cur = new Date(sprintCfg.start + 'T00:00:00'); }
    let guard = 0;
    while (cur <= end && guard < 120) {
      sprintDates.push(toLocalYMD(cur));
      cur.setDate(cur.getDate() + 1);
      guard++;
    }
    SPRINT_DAYS = sprintDates.length || 1;
    todayIdx = sprintDates.indexOf(todayStr);
  }
  rebuildSprintDates();

  let hmDateMap = {};
  try {
    const savedMap = JSON.parse(localStorage.getItem(HM_KEY) || 'null');
    if (savedMap && typeof savedMap === 'object' && !Array.isArray(savedMap)) hmDateMap = savedMap;
  } catch(e) {}
  // Seed past days of current sprint up to yesterday as active (level 2) only if empty
  if (Object.keys(hmDateMap).length === 0) {
    sprintDates.forEach(dStr => { if (dStr < todayStr) hmDateMap[dStr] = 2; });
  }

  function saveHmMap() {
    try { localStorage.setItem(HM_KEY, JSON.stringify(hmDateMap)); } catch(e) {}
    if (typeof syncToServer === 'function') syncToServer();
  }

  window.toggleSprintEditBox = function() {
    const box = document.getElementById('sprintEditBox');
    if (!box) return;
    const show = box.style.display === 'flex';
    box.style.display = show ? 'none' : 'flex';
    if (!show) {
      document.getElementById('sprintStartInp').value = sprintCfg.start;
      document.getElementById('sprintEndInp').value = sprintCfg.end;
    }
  };

  window.saveSprintDates = function() {
    const s = document.getElementById('sprintStartInp').value;
    const e = document.getElementById('sprintEndInp').value;
    if (!s || !e || s > e) return;
    sprintCfg = { start: s, end: e };
    try { localStorage.setItem(SPRINT_CFG_KEY, JSON.stringify(sprintCfg)); } catch(err) {}
    if (typeof syncToServer === 'function') syncToServer();
    rebuildSprintDates();
    document.getElementById('sprintEditBox').style.display = 'none';
    renderHubWidgets();
  };

  window.resetSprintCurrentMonth = function() {
    sprintCfg = getCurrentMonthBounds();
    try { localStorage.setItem(SPRINT_CFG_KEY, JSON.stringify(sprintCfg)); } catch(err) {}
    if (typeof syncToServer === 'function') syncToServer();
    rebuildSprintDates();
    document.getElementById('sprintEditBox').style.display = 'none';
    renderHubWidgets();
  };

  function savePcm() {
    try { localStorage.setItem(PCM_KEY, JSON.stringify(pcmState)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
  }


  window.onStudyScaleInput = function(val) {
    const hrs = Math.max(0, Math.min(14, parseFloat(val) || 0));
    pcmState.focusMins = Math.round(hrs * 60);
    savePcm();
    renderHubWidgets();
  };

  window.stepStudyTime = function(delta) {
    const curHrs = (pcmState.focusMins || 0) / 60;
    const nextHrs = Math.max(0, Math.min(14, Math.round((curHrs + delta) * 2) / 2));
    pcmState.focusMins = Math.round(nextHrs * 60);
    savePcm();
    renderHubWidgets();
  };

  window.chgPcmQ = function(subj, delta) {
    pcmState[subj] = Math.max(0, (pcmState[subj] || 0) + delta);

    savePcm();
    renderHubWidgets();
  };

  window.editPcmAim = function() {
    const val = prompt('Set daily question aim per subject (e.g. 30 for 90 Qs/day):', pcmState.aim);
    const num = parseInt(val, 10);
    if (num && num > 0 && num <= 200) {
      pcmState.aim = num;
      savePcm();
      renderHubWidgets();
    }
  };


  window.pullTodaySticky = function() {
    const alreadyPulled = (streakState.lastActiveDate === todayStr && hmDateMap[todayStr] === 3);
    if (alreadyPulled) {
      streakState.streak = Math.max(0, (streakState.streak || 1) - 1);
      streakState.lastActiveDate = yesterdayStr;
      delete hmDateMap[todayStr];
    } else {
      if (streakState.lastActiveDate !== todayStr) {
        streakState.streak = (streakState.lastActiveDate === yesterdayStr || (streakState.streak || 0) > 0)
          ? (streakState.streak || 0) + 1
          : 1;
        streakState.lastActiveDate = todayStr;
      }
      streakState.bestStreak = Math.max(streakState.bestStreak || 0, streakState.streak);
      hmDateMap[todayStr] = 3;
    }
    saveStreak();
    saveHmMap();
    renderHubWidgets();
  };

  window.cycleHmCell = function(dStr) {
    const cur = hmDateMap[dStr] || 0;
    hmDateMap[dStr] = (cur + 1) % 4;
    saveHmMap();
    renderHubWidgets();
  };

  function renderHubWidgets() {
    const aim = pcmState.aim || 30;
    const totAim = aim * 3;
    const totQs = pcmState.Phy + pcmState.Chem + pcmState.Math;

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('pcmTotBadge', `${totQs} / ${totAim} Qs`);
    setTxt('pcmValPhy', `${pcmState.Phy} / ${aim}`);
    setTxt('pcmValChem', `${pcmState.Chem} / ${aim}`);
    setTxt('pcmValMath', `${pcmState.Math} / ${aim}`);
    setTxt('pcmAimDisplay', aim);

    const setW = (id, q) => { const el = document.getElementById(id); if (el) el.style.width = `${Math.min(34, (q / totAim) * 100)}%`; };
    setW('pcmBarPhy', pcmState.Phy);
    setW('pcmBarChem', pcmState.Chem);
    setW('pcmBarMath', pcmState.Math);

    // Heatmap (Dynamic Editable Sprint)
    const hmGrid = document.getElementById('hubHeatmapGrid');
    if (hmGrid) {
      hmGrid.innerHTML = sprintDates.map((dStr, i) => {
        const lvl = hmDateMap[dStr] || 0;
        const cls = lvl > 0 ? `l${lvl}` : '';
        const td = (dStr === todayStr) ? 'today-cell' : '';
        const dayNum = parseInt(dStr.split('-')[2], 10);
        const label = (dStr === sprintCfg.end) ? '🎯' : dayNum;
        const fire = lvl === 3 ? '🔥' : label;
        return `<div class="hm-cell ${cls} ${td} ${lvl === 3 ? 'has-fire' : ''}" onclick="cycleHmCell('${dStr}')" title="${dStr}${dStr === sprintCfg.end ? ' (Target)' : ''}">${fire}</div>`;
      }).join('');
    }
    const activeCount = sprintDates.filter(d => (hmDateMap[d] || 0) > 0).length;
    const consistPct = Math.round((activeCount / SPRINT_DAYS) * 100);
    const endParts = sprintCfg.end.split('-');
    const mShort = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][parseInt(endParts[1],10)-1] || '';
    const endLabel = `${parseInt(endParts[2],10)} ${mShort}`;
    setTxt('hmActiveDays', `${activeCount}/${SPRINT_DAYS}`);
    setTxt('hmConsistBadge', `Target: ${endLabel} • ${consistPct}%`);
    if (typeof renderStreakUI === 'function') renderStreakUI();

    // Daily Scoreboard (Tasks + Revision + Questions)
    const todayTasks = state.tasks.filter(isTaskActiveToday);
    const tDone = todayTasks.filter(t => t.done).length;
    const tTot = todayTasks.length;
    const rDone = coachingRevData.filter(d => d.done).length;
    const rTot = coachingRevData.length;

    setTxt('hubSumTasks', `${tDone}/${tTot}`);
    setTxt('hubSumRev', `${rDone}/${rTot}`);
    setTxt('hubSumQs', `${totQs}/${totAim}`);
    const hrsVal = (pcmState.focusMins / 60).toFixed(1);
    setTxt('hubSumFocus', `${hrsVal}h`);
    setTxt('studyTimeValBadge', `${hrsVal} hrs`);
    const sSlider = document.getElementById('studyTimeSlider');
    if (sSlider) sSlider.value = hrsVal;

    const taskRatio = tTot ? (tDone / tTot) : 1;
    const revRatio = rTot ? (rDone / rTot) : 1;
    const qRatio = Math.min(1, totQs / totAim);
    const overallPct = Math.round(((taskRatio + revRatio + qRatio) / 3) * 100);

    setTxt('hubScorePct', `${overallPct}%`);
    const arc = document.getElementById('hubScoreArc');
    if (arc) arc.style.strokeDashoffset = 87.96 - (87.96 * overallPct / 100);
    setTxt('hubScoreStatus', overallPct >= 75 ? 'ON TRACK' : (overallPct >= 40 ? 'IN PROGRESS' : 'START NOW'));
  }

  // =========================================================
  // 10. MASTER RENDER & INITIALIZATION
  // =========================================================
  function render() {
    const todayTasks = state.tasks.filter(isTaskActiveToday);
    const total = todayTasks.length;
    const completed = todayTasks.filter(t => t.done).length;
    const planned = total - completed;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    const ringArc = document.getElementById('task-ring-arc');
    if (ringArc) ringArc.style.strokeDashoffset = 87.96 - (87.96 * pct / 100);
    const ringPct = document.getElementById('ringPctTxt');
    if (ringPct) ringPct.textContent = `${pct}%`;

    const statPlanned = document.getElementById('statPlannedNum');
    if (statPlanned) statPlanned.textContent = planned;
    const statComp = document.getElementById('statCompletedNum');
    if (statComp) statComp.textContent = completed;

    const subRemaining = document.getElementById('taskSubRemaining');
    if (subRemaining) {
      subRemaining.textContent = (planned === 0 && total > 0)
        ? 'All targets completed today! Excellent work.'
        : `You're ${planned} task${planned === 1 ? '' : 's'} away from finishing`;
    }

    const dockTaskBadge = document.getElementById('dock-task-badge');
    if (dockTaskBadge) {
      dockTaskBadge.textContent = planned;
      dockTaskBadge.style.display = planned > 0 ? 'grid' : 'none';
    }

    renderTasks();
    renderRadar();
    renderFutureTasks();
    renderBacklogs();
    renderRevision();
    if (typeof renderHubWidgets === "function") renderHubWidgets();
  }

  // Initialize Themes, Clocks, and Default Drawer LAST
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch(e) {}
  if (!savedTheme) savedTheme = dayNames[new Date().getDay()] || 'wed';
  window.applyTheme(savedTheme);

  try { window.setHubTheme(localStorage.getItem(HUB_THEME_KEY) || 'auto'); } catch(e) { window.setHubTheme('auto'); }



  // =========================================================
  // DISK-BACKED PERSISTENCE SYNC (/api/state on localhost)
  // =========================================================
  const IS_LOCALHOST = (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
  let _syncTimer = null;
  function syncToServer() {
    if (!IS_LOCALHOST) return;
    clearTimeout(_syncTimer);
    _syncTimer = setTimeout(() => {
      try {
        fetch('/api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            [STORAGE_KEY]: state,
            [PCM_KEY]: pcmState,
            [HM_KEY]: hmDateMap,
            [SPRINT_CFG_KEY]: sprintCfg,
            [STREAK_KEY]: streakState,
            akiva_coaching_revision_v2: coachingRevData
          })
        }).catch(() => {});
      } catch(e) {}
    }, 150);
  }

  function syncFromServer() {
    if (!IS_LOCALHOST) return;
    fetch('/api/state')
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data || typeof data !== 'object') return;
        let updated = false;
        if (data[STORAGE_KEY]) {
          state = data[STORAGE_KEY];
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(e) {}
          updated = true;
        }
        if (data[PCM_KEY] && data[PCM_KEY].date === todayStr) {
          pcmState = data[PCM_KEY];
          try { localStorage.setItem(PCM_KEY, JSON.stringify(pcmState)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
          updated = true;
        }
        if (Array.isArray(data[HM_KEY]) && data[HM_KEY].length === SPRINT_DAYS) {
          hmLevels = data[HM_KEY];
          try { localStorage.setItem(HM_KEY, JSON.stringify(hmLevels)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
          updated = true;
        }
        if (data[STREAK_KEY]) {
          streakState = data[STREAK_KEY];
          try { localStorage.setItem(STREAK_KEY, JSON.stringify(streakState)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
          updated = true;
        }
        if (Array.isArray(data.akiva_coaching_revision_v2)) {
          coachingRevData = data.akiva_coaching_revision_v2;
          try { localStorage.setItem('akiva_coaching_revision_v2', JSON.stringify(coachingRevData)); } catch(e) {} if (typeof syncToServer === "function") syncToServer();
          updated = true;
        }
        if (updated) {
          rolloverExpiredTasks();
          render();
        }
      }).catch(() => {});
  }

  window.addEventListener('storage', function(e) {
    if (e.key === STORAGE_KEY && e.newValue) {
      try { state = JSON.parse(e.newValue); render(); } catch(err) {}
    } else if (e.key === 'akiva_coaching_revision_v2' && e.newValue) {
      try { coachingRevData = JSON.parse(e.newValue); render(); } catch(err) {}
    } else if (e.key === STREAK_KEY && e.newValue) {
      try { streakState = JSON.parse(e.newValue); render(); } catch(err) {}
    }
  });

  syncFromServer();
  setInterval(updateDeskClock, 1000);
  updateDeskClock();
  setInterval(updateHubClock, 1000);
  updateHubClock();

  window.toggleDrawerExpand = function(btn) {
    const drw = btn.closest('.akiva-drawer, .hub-drawer');
    if (!drw) return;
    const isExp = drw.classList.toggle('expanded');
    btn.textContent = isExp ? '⤡' : '⤢';
    btn.title = isExp ? 'Collapse drawer' : 'Expand drawer';
  };

  document.querySelectorAll('.drawer-hud').forEach(hud => {
    const closeBtn = hud.querySelector('.drawer-hud-close');
    if (!closeBtn) return;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; align-items:center; gap:5px;';
    const expBtn = document.createElement('button');
    expBtn.className = 'drawer-hud-close';
    expBtn.textContent = '⤢';
    expBtn.title = 'Expand drawer';
    expBtn.onclick = function() { window.toggleDrawerExpand(this); };
    closeBtn.parentNode.insertBefore(wrap, closeBtn);
    wrap.appendChild(expBtn);
    wrap.appendChild(closeBtn);
  });

  render();
  window.closeAllDrawers();


  // =========================================================
  // MOBILE SLIDE-IN / SWIPEABLE SIDEBAR
  // =========================================================
  window.setMobileRailOpen = function(open) {
    const dockWrap = document.getElementById('dockWrap');
    const mobileTab = document.getElementById('akMobileTab');
    const mobileBackdrop = document.getElementById('akMobileBackdrop');
    if (!dockWrap) return;
    dockWrap.classList.toggle('mobile-open', !!open);
    if (mobileTab) mobileTab.classList.toggle('hidden', !!open);
    if (mobileBackdrop) mobileBackdrop.classList.toggle('open', !!open);
    if (!open && window.innerWidth <= 768 && typeof window.closeAllDrawers === 'function') {
      window.closeAllDrawers();
    }
  };

  (function setupMobileSlide() {
    const dockWrap = document.getElementById('dockWrap');
    const mobileTab = document.getElementById('akMobileTab');
    if (!dockWrap) return;

    if (mobileTab) {
      mobileTab.addEventListener('click', function() {
        window.setMobileRailOpen(true);
      });
    }

    let trackMode = null; // 'open' | 'close'
    let startX = 0;
    let startY = 0;
    let lockedHoriz = false;
    let lastDx = 0;

    document.addEventListener('touchstart', function(e) {
      if (window.innerWidth > 768 || !e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      const isOpen = dockWrap.classList.contains('mobile-open');
      if (!isOpen) {
        if (t.clientX <= 42 || (e.target && e.target.closest && e.target.closest('#akMobileTab'))) {
          trackMode = 'open';
        } else {
          return;
        }
      } else {
        if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
        if (e.target && e.target.closest && e.target.closest('#dockWrap')) {
          trackMode = 'close';
        } else {
          return;
        }
      }
      startX = t.clientX;
      startY = t.clientY;
      lockedHoriz = false;
      lastDx = 0;
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
      if (!trackMode || !e.touches || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (!lockedHoriz) {
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          lockedHoriz = true;
          dockWrap.classList.add('dragging');
        } else if (Math.abs(dy) > 12) {
          trackMode = null;
          return;
        } else {
          return;
        }
      }
      lastDx = dx;
      if (trackMode === 'open') {
        const tx = Math.min(0, -84 + Math.max(0, dx));
        dockWrap.style.transform = 'translateX(' + tx + 'px)';
      } else {
        const tx = Math.max(-84, Math.min(0, dx));
        dockWrap.style.transform = 'translateX(' + tx + 'px)';
      }
    }, { passive: true });

    function finishTouch() {
      if (!trackMode) return;
      const mode = trackMode;
      const wasLocked = lockedHoriz;
      const dx = lastDx;
      trackMode = null;
      lockedHoriz = false;
      dockWrap.classList.remove('dragging');
      dockWrap.style.transform = '';
      if (!wasLocked) return;
      if (mode === 'open' && dx > 28) {
        window.setMobileRailOpen(true);
      } else if (mode === 'close' && dx < -32) {
        window.setMobileRailOpen(false);
      }
    }

    document.addEventListener('touchend', finishTouch, { passive: true });
    document.addEventListener('touchcancel', finishTouch, { passive: true });

    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        dockWrap.classList.remove('mobile-open', 'dragging');
        dockWrap.style.transform = '';
        if (mobileTab) mobileTab.classList.remove('hidden');
        const bd = document.getElementById('akMobileBackdrop');
        if (bd) bd.classList.remove('open');
      }
    });
  })();

  // =========================================================
  // RAIL VERTICAL LENGTH DRAG-RESIZE (From Bottom)
  // =========================================================
  const RAIL_H_KEY = 'akiva_rail_height_v1';
  const railEl = document.querySelector('.d1-rail');
  const resizeHandle = document.getElementById('railResizeHandle');

  if (railEl) {
    try {
      const savedH = localStorage.getItem(RAIL_H_KEY);
      if (savedH && window.innerWidth > 768) railEl.style.height = savedH + 'px';
    } catch(e) {}
  }

  if (railEl && resizeHandle) {
    let dragging = false;
    resizeHandle.addEventListener('mousedown', function(e) {
      e.preventDefault();
      dragging = true;
      document.body.style.cursor = 'ns-resize';
    });
    document.addEventListener('mousemove', function(e) {
      if (!dragging) return;
      const newH = Math.max(410, Math.min(window.innerHeight - 28, e.clientY - 14));
      railEl.style.height = newH + 'px';
    });
    document.addEventListener('mouseup', function() {
      if (!dragging) return;
      dragging = false;
      document.body.style.cursor = '';
      try { localStorage.setItem(RAIL_H_KEY, parseInt(railEl.style.height, 10)); } catch(e) {}
    });
    resizeHandle.addEventListener('dblclick', function() {
      railEl.style.height = '';
      try { localStorage.removeItem(RAIL_H_KEY); } catch(e) {}
    });
  }

})();

    window.akOpenScreen = function(scr) {
      if (window.openWidget) {
        window.openWidget(scr === 'today' ? 'task' : (scr || 'task'));
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAkivaSuite);
  } else {
    mountAkivaSuite();
  }
})();
