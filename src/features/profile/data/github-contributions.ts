import type { Activity } from "@/components/ui/contribution-graph";
import { GITHUB_USERNAME } from "@/config/site";

type GitHubContributionsResponse = {
  contributions: Activity[];
};

export async function getGitHubContributions() {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return null;

    const data = (await res.json()) as GitHubContributionsResponse;
    return Array.isArray(data.contributions) && data.contributions.length
      ? data.contributions
      : null;
  } catch {
    return null;
  }
}
