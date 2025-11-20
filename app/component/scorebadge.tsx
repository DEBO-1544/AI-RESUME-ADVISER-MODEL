export default function ScoreBadge({ score }: { score: number }) {
  let badgecolor = "";
  let msgtext = "";

  if (score >= 80) {
    badgecolor = "bg-green-100 text-green-800";
    msgtext = "Excellent";
  } else if (score >= 60) {
    badgecolor = "bg-yellow-100 text-yellow-800";
    msgtext = "Average";
  } else {
    badgecolor = "bg-red-100 text-red-800";
    msgtext = "Poor";
  }

  return (
    <div className={`px-3 py-1 rounded-full ${badgecolor} w-fit`}>
      <p className="text-sm font-medium">{msgtext}</p>
    </div>
  );
}
