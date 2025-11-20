import Scoremeter from "./scoremeter";
import ScoreBadge from "./scorebadge";





export default function Summary({ feedback }: { feedback: Feedback }) {
    const Category = ({ title, score }: { title: string; score: number }) => {
  const textColor =
    score > 69
      ? "text-green-600"
      : score > 49
      ? "text-yellow-600"
      : "text-red-600";

  return (
    <div className="resume-summary">
      <div className="category">
        <div className="flex flex-row gap-2 items-center justify-center">
          <p className="text-2xl">{title}</p>
          <ScoreBadge score={score} />
        </div>
        <p className="text-2xl ">
          <span className={textColor}>{score}</span>/100
        </p>
      </div>
    </div>
  );
};

  console.log("FEEDBACK → ", feedback);

  return (
    <div className="bg-white rounded-2xl shadow-md w-full p-4">
      {/* Top Score Section */}
      <div className="flex flex-row items-center p-4 gap-8">

        <Scoremeter score={feedback.overallScore} />

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold">Your Resume Score</h2>
           <ScoreBadge score={feedback.overallScore} />
        </div>
      </div>

      {/* Sub Scores */}
      <div className="mt-4 flex flex-col gap-2">
        <Category title="Tone and Style Score" score={feedback.toneAndStyle.score} />
        <Category title="ATS Compatibility Score" score={feedback.ATS.score} />
        <Category title="Structure Score " score={feedback.structure.score} />
        <Category title="Content Quality Score" score={feedback.content.score} />
      </div>
    </div>
  );
}
