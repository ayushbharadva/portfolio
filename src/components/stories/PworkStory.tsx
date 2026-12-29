/** pwork at each stage of the story, with the made-up sample papers from its repo. */
export function PworkStory({ stage }: { stage: number }) {
  const compared = stage >= 1;
  const written = stage >= 2;
  const approved = stage >= 3;
  const wire = "transition-all duration-700";
  return (
    <div className="window flex h-full min-h-[29rem] flex-col text-[0.875rem]">
      <div className="flex items-center justify-between border-b border-rule px-4 py-3 sm:px-5">
        <span className="font-medium">pwork</span>
        <span className="text-muted">{approved ? "Sent once" : written ? "Waiting for you" : compared ? "2 changes found" : "New letter"}</span>
      </div>

      <div className="grid flex-1 grid-cols-2 content-center gap-3 p-4 sm:gap-5 sm:p-6">
        <Paper title="Last year's policy" premium={compared ? "₹7,800" : "?"} discount={compared ? "20%" : "?"} className={`${wire} ${compared ? "scale-100 opacity-100" : "scale-95 opacity-45"}`} />
        <Paper title="Renewal letter" premium="₹9,200" discount="Not applied" marked={compared} />
        <p className={`col-span-2 rounded-lg border border-bad px-3 py-2 font-medium text-bad ${wire} ${compared ? "opacity-100" : "opacity-0"}`}>₹1,400 more to pay, and the 20% discount is missing</p>
      </div>

      <div className="border-t border-rule bg-inset px-4 py-4 sm:px-5">
        <p className="flex justify-between gap-4 text-muted">
          <span>Email to the insurer</span>
          <span className={`font-medium text-clay ${wire} ${written ? "opacity-100" : "opacity-0"}`}>{approved ? "Approved by you" : "Numbers checked"}</span>
        </p>
        <p className={`mt-1 min-h-[6em] max-w-[52ch] text-[1rem] leading-normal sm:min-h-[4.5em] ${written ? "font-medium" : "text-muted"}`}>
          {written ? "Why did the premium go up? Why did the discount change? If it is a mistake, please correct the premium." : compared ? "Not written yet." : "Looking for last year's policy."}
        </p>
      </div>
    </div>
  );
}

function Paper({ title, premium, discount, marked = false, className = "" }: { title: string; premium: string; discount: string; marked?: boolean; className?: string }) {
  const value = `mt-0.5 font-medium transition-colors duration-700 ${marked ? "text-bad" : ""}`;
  return (
    <div className={`rounded-lg border border-rule bg-surface px-3 py-3 sm:px-4 ${className}`}>
      <p className="font-medium">{title}</p>
      <p className="text-[0.8125rem] text-muted">Policy MH-4471</p>
      <p className="mt-3 text-[0.8125rem] text-muted">Premium</p>
      <p className={`text-[1.125rem] ${value}`}>{premium}</p>
      <p className="mt-2 text-[0.8125rem] text-muted">No-claim discount</p>
      <p className={value}>{discount}</p>
    </div>
  );
}
