import { Approval } from "./Approval";
import { Drift } from "./Drift";
import { Puzzle } from "./Puzzle";

/** The working piece on each project's page. */
export const figures: Record<string, React.ReactNode> = {
  pwork: <Approval />,
  patchpilot: <Drift />,
  chesspal: <Puzzle />,
};
