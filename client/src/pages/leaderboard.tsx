import PageHeading from "@/components/page-heading";
import ArrowLink from "@/components/ui/arrow-link";
import { comingSoon } from "@/lib/features";
import { cn } from "@/lib/utils";

// Made-up rows, labelled as a sample on the page.
const rows = [
  { name: "Student A", branch: "CSE", batch: 2027, solved: 612, points: 2480 },
  { name: "Student B", branch: "IT", batch: 2027, solved: 540, points: 2315 },
  { name: "Student C", branch: "ECE", batch: 2028, solved: 498, points: 2120 },
  { name: "Student D", branch: "CSE", batch: 2028, solved: 431, points: 1890 },
  { name: "Student E", branch: "IT", batch: 2029, solved: 377, points: 1645 },
  { name: "Student F", branch: "EE", batch: 2027, solved: 320, points: 1410 },
];

const number = new Intl.NumberFormat("en-IN");

export default function LeaderboardPage() {
  return (
    <section className="mx-auto w-full max-w-[74rem] px-4 pt-10 pb-20 md:pt-16">
      <title>Leaderboard | AlumLens</title>
      <PageHeading title="See where you stand at SGSITS">
        <p>
          Link your LeetCode, Codeforces, CodeChef and GitHub profiles to earn points. You only
          appear here if you choose to.
        </p>
      </PageHeading>
      <ArrowLink to={comingSoon("leaderboard")} className="mt-8">
        Join the leaderboard
      </ArrowLink>

      <div className="mt-12 rounded-3xl bg-foreground p-5 text-background sm:p-8">
        <table className="w-full text-left">
          <caption className="caption-bottom pt-6 text-left text-sm text-background/70">
            Sample leaderboard with made-up students and scores
          </caption>
          <thead className="text-sm text-background/70">
            <tr>
              <th scope="col" className="w-12 pb-3 font-normal sm:w-20">Rank</th>
              <th scope="col" className="pb-3 font-normal">Student</th>
              <th scope="col" className="pb-3 font-normal max-sm:hidden">Branch</th>
              <th scope="col" className="pb-3 font-normal max-sm:hidden">Batch</th>
              <th scope="col" className="pb-3 text-right font-normal max-sm:hidden">
                Problems solved
              </th>
              <th scope="col" className="pb-3 text-right font-normal">Points</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((row, index) => (
              <tr key={row.name} className="border-t border-background/20">
                <td className={cn("py-4 text-xl font-medium", index === 0 && "text-accent")}>
                  {index + 1}
                </td>
                <td className="py-4 font-medium">
                  {row.name}
                  <span className="block text-sm font-normal text-background/70 sm:hidden">
                    {row.branch}, {row.batch}
                  </span>
                </td>
                <td className="py-4 max-sm:hidden">{row.branch}</td>
                <td className="py-4 max-sm:hidden">{row.batch}</td>
                <td className="py-4 text-right max-sm:hidden">{row.solved}</td>
                <td className={cn("py-4 text-right font-medium", index === 0 && "text-accent")}>
                  {number.format(row.points)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
