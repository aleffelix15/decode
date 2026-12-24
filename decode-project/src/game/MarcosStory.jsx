import { StoryIntro } from "./StoryIntro";
import { ResultScreen } from "./ResultScreen";
import { ChoiceChapter } from "./ChoiceChapter";
import { MarcosChapter4 } from "./MarcosChapter4";
import { DecisionChapter } from "./DecisionChapter";
import { PatternScanner } from "./PatternScanner";
import { CHAPTERS_B, REPORT_CONCEPTS_B } from "../data";

/* Caso Marcos: mesmas etapas do caso Sofia (NarrativeGame), com o próprio conteúdo. */
export function MarcosStory({ stage, detected, onChapterDone, onExit, onModule, onReplay, metrics }) {
  if (stage === "intro") return <StoryIntro label="MARCOS" onStart={() => onChapterDone("start")} onExit={onExit} />;
  if (stage === "result") {
    return (
      <ResultScreen
        detected={detected}
        metrics={metrics}
        onModule={onModule}
        onDashboard={onExit}
        onReplay={onReplay}
        concepts={REPORT_CONCEPTS_B}
        title="MARCOS // DECODE"
      />
    );
  }

  let body = null;
  if (stage === 0) body = <ChoiceChapter chapter={CHAPTERS_B[0]} detected={detected} onChapterDone={onChapterDone} onExit={onExit} />;
  else if (stage === 1) body = <ChoiceChapter chapter={CHAPTERS_B[1]} detected={detected} onChapterDone={onChapterDone} onExit={onExit} />;
  else if (stage === 2) body = <ChoiceChapter chapter={CHAPTERS_B[2]} detected={detected} onChapterDone={onChapterDone} onExit={onExit} />;
  else if (stage === 3) body = <MarcosChapter4 onDone={() => onChapterDone("cap4-done")} onExit={onExit} />;
  else if (stage === 4) body = <DecisionChapter chapter={CHAPTERS_B[4]} name="Camila" initial="C" onDone={onChapterDone} onExit={onExit} />;

  return (
    <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-5 lg:gap-6 items-start w-full">
      <div className="flex-1 min-w-0 w-full">{body}</div>
      <div className="w-full lg:w-auto">
        <PatternScanner detected={detected} concepts={REPORT_CONCEPTS_B} />
      </div>
    </div>
  );
}
