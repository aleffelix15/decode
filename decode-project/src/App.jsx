import { useState, useEffect, useRef } from "react";
import { C, rgba } from "./theme";
import { CHAPTER4, CHAPTERS_B, INSIGHT_BY_ID } from "./data";
import { executePanicExit } from "./quickExit";

import { Sidebar, MobileNav } from "./components/Nav";
import { QuickExit } from "./components/QuickExit";
import { BackdropGradient } from "./components/BackdropGradient";

import { Landing } from "./screens/Landing";
import { Onboarding } from "./screens/Onboarding";
import { Dashboard } from "./screens/Dashboard";
import { CaseSelectScreen } from "./screens/CaseSelectScreen";
import { LevelSelect } from "./screens/LevelSelect";
import { InsightsScreen } from "./screens/InsightsScreen";
import { ShieldScreen } from "./screens/ShieldScreen";
import { HelpScreen } from "./screens/HelpScreen";
import { AlgorithmScreen } from "./screens/AlgorithmScreen";
import { HiddenFilesScreen } from "./screens/HiddenFilesScreen";
import { FirewallScreen } from "./screens/FirewallScreen";
import { RecoveredFilesScreen } from "./screens/RecoveredFilesScreen";
import { TriagemScreen } from "./screens/TriagemScreen";
import { TimelineScreen } from "./screens/TimelineScreen";
import { DataLabScreen } from "./screens/DataLabScreen";

import { NarrativeGame } from "./game/NarrativeGame";
import { MarcosStory } from "./game/MarcosStory";

const newCase = () => ({
  chapter: 0,
  finished: false,
  detected: new Set(),
  metrics: { awareness: 0, support: 0, risk: 0, hits: 0 },
});

/* Padrões que o capítulo 4 de cada caso revela sozinho. */
const CHAPTER4_PATTERNS = { sofia: CHAPTER4.patternIds, marcos: CHAPTERS_B[3].patternIds };

export default function App() {
  const [screen, setScreen] = useState("landing");
  /* "intro", capítulo de 0 a 4, ou "result", sempre do caso ativo. */
  const [stage, setStage] = useState("intro");
  const [activeCase, setActiveCase] = useState("sofia");
  const [cases, setCases] = useState(() => ({ sofia: newCase(), marcos: newCase() }));
  const [unlockedInsights, setUnlockedInsights] = useState(new Set());

  const escCount = useRef(0);
  const escTimer = useRef(null);

  const ORIGINAL_TITLE = "DECODE — Descriptografando a Violência";
  const CAMOUFLAGE_TITLE = "Pesquisa - Web";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen, stage]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.title = CAMOUFLAGE_TITLE;
      } else {
        document.title = ORIGINAL_TITLE;
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        escCount.current += 1;
        clearTimeout(escTimer.current);
        escTimer.current = setTimeout(() => {
          escCount.current = 0;
        }, 800);

        if (escCount.current >= 2) {
          escCount.current = 0;
          executePanicExit();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (s) => setScreen(s);

  const unlockInsights = (ids) => {
    setUnlockedInsights((prev) => new Set([...prev, ...ids.filter((id) => INSIGHT_BY_ID[id])]));
  };

  /* Registra o avanço do caso ativo: novos padrões e o que mais mudou. */
  const updateCase = (patterns, change) => {
    setCases((prev) => {
      const current = prev[activeCase];
      return {
        ...prev,
        [activeCase]: { ...current, detected: new Set([...current.detected, ...patterns]), ...change(current) },
      };
    });
    unlockInsights(patterns);
  };

  const openCase = (id) => {
    const { chapter, finished } = cases[id];
    setActiveCase(id);
    setScreen("game");
    setStage(finished ? "result" : chapter === 0 ? "intro" : chapter);
  };

  /* Recomeça o caso ativo. Os insights já descobertos continuam. */
  const replayCase = () => {
    setCases((prev) => ({ ...prev, [activeCase]: newCase() }));
    setStage("intro");
  };

  const handleChapterDone = (payload, impact) => {
    if (stage === "intro") {
      setStage(0);
    } else if (stage <= 2) {
      const next = stage + 1;
      updateCase(payload ? [payload] : [], ({ metrics: m }) => ({
        chapter: next,
        metrics: {
          awareness: m.awareness + impact.awareness,
          support: m.support + impact.support,
          risk: m.risk + impact.risk,
          hits: m.hits + (payload ? 1 : 0),
        },
      }));
      setStage(next);
    } else if (stage === 3) {
      updateCase(CHAPTER4_PATTERNS[activeCase], () => ({ chapter: 4 }));
      setStage(4);
    } else {
      const { ids, ...decision } = payload;
      const listened = ids.includes("acolher") && !ids.includes("culpar");
      updateCase(listened ? ["manipulacao"] : [], ({ metrics }) => ({
        chapter: 5,
        finished: true,
        metrics: { ...metrics, ...decision },
      }));
      setStage("result");
    }
  };

  const onModule = (s) => setScreen(s);

  const backdropStage = (() => {
    if (screen === "landing" || screen === "onboarding") return "landing";
    if (screen === "game" && stage === "result") return "result";
    if (screen === "game") return "story";
    if (screen === "datalab") return "data";
    return "module";
  })();

  let content;
  if (screen === "landing") {
    content = <Landing onStart={() => setScreen("onboarding")} onHow={() => setScreen("onboarding")} />;
  } else if (screen === "onboarding") {
    content = <Onboarding onDone={() => setScreen("dashboard")} />;
  } else {
    let body;
    if (screen === "dashboard") {
      body = (
        <Dashboard
          storySofia={cases.sofia}
          storyMarcos={cases.marcos}
          unlockedInsights={unlockedInsights}
          go={go}
          onPlaySofia={() => openCase("sofia")}
          onPlayMarcos={() => openCase("marcos")}
          onTriagem={() => go("triagem")}
          onDataLab={() => go("datalab")}
        />
      );
    } else if (screen === "levels") {
      body = (
        <CaseSelectScreen
          storySofia={cases.sofia}
          storyMarcos={cases.marcos}
          onBack={() => go("dashboard")}
          onPlaySofia={() => openCase("sofia")}
          onPlayMarcos={() => openCase("marcos")}
        />
      );
    } else if (screen === "levelselect") {
      body = (
        <LevelSelect
          story={cases[activeCase]}
          onPlay={() => openCase(activeCase)}
          onBack={() => go("dashboard")}
        />
      );
    } else if (screen === "insights") {
      body = <InsightsScreen unlockedInsights={unlockedInsights} onBack={() => go("dashboard")} />;
    } else if (screen === "shield") {
      body = <ShieldScreen storySofia={cases.sofia} storyMarcos={cases.marcos} unlockedInsights={unlockedInsights} onBack={() => go("dashboard")} />;
    } else if (screen === "help") {
      body = <HelpScreen onBack={() => go("dashboard")} />;
    } else if (screen === "algorithm") {
      body = <AlgorithmScreen onBack={() => go("dashboard")} />;
    } else if (screen === "hiddenfiles") {
      body = <HiddenFilesScreen onBack={() => go("dashboard")} />;
    } else if (screen === "firewall") {
      body = <FirewallScreen onBack={() => go("dashboard")} />;
    } else if (screen === "datalab") {
      body = <DataLabScreen onBack={() => go("dashboard")} />;
    } else if (screen === "recovered") {
      body = <RecoveredFilesScreen onDiscover={(id) => unlockInsights([id])} onBack={() => go("dashboard")} />;
    } else if (screen === "triagem") {
      body = <TriagemScreen onBack={() => go("dashboard")} />;
    } else if (screen === "timeline") {
      body = <TimelineScreen onBack={() => go("dashboard")} />;
    } else if (screen === "game") {
      const onExit = () => setScreen("dashboard");
      const Story = activeCase === "marcos" ? MarcosStory : NarrativeGame;
      body = (
        <Story
          stage={stage}
          detected={cases[activeCase].detected}
          metrics={cases[activeCase].metrics}
          onChapterDone={handleChapterDone}
          onExit={onExit}
          onModule={onModule}
          onReplay={replayCase}
        />
      );
    }

    content = (
      <div className="relative flex min-h-screen w-full">
        <BackdropGradient stage={backdropStage} />
        <div className="relative z-10 flex min-h-screen w-full">
          <Sidebar screen={screen} go={go} />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 p-3 xs:p-4 sm:p-5 pt-16 xs:pt-18 sm:pt-20 md:p-8 md:pt-20 lg:p-10 pb-28 xs:pb-32 sm:pb-36 md:pb-10 lg:pb-10 max-w-7xl lg:mx-auto w-full min-w-0 focus:outline-none"
            style={{
              paddingTop: "max(4.5rem, calc(4.5rem + env(safe-area-inset-top, 0px)))",
            }}
          >
            {body}
            <footer className="mt-10 text-xs text-center" style={{ color: C.sub }}>
              DECODE · Agosto Lilás. Não guardamos dados pessoais.
            </footer>
          </main>
          <MobileNav screen={screen} go={go} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full" style={{ background: C.bg, color: C.text, fontFamily: "'Manrope Variable', system-ui, -apple-system, sans-serif" }}>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
        }
        button:focus-visible, a:focus-visible, summary:focus-visible { outline: 2px solid ${C.lilacBright}; outline-offset: 2px; }
        :focus-visible { --tw-ring-color: ${rgba(C.lilac, 0.5)}; }
        .skip-link {
          position: absolute; top: -100px; left: 1rem; z-index: 100;
          background: ${C.lilac}; color: #fff; padding: 0.6rem 1rem;
          border-radius: 0.5rem; font-weight: 700; font-size: 0.875rem;
          transition: top 0.15s ease;
        }
        .skip-link:focus { top: 1rem; }
      `}</style>
      {screen !== "landing" && screen !== "onboarding" && (
        <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
      )}
      {content}
      <QuickExit />
    </div>
  );
}
