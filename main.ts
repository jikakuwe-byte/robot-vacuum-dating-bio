// Entry for make.fun's "Funniest Robot Vacuum Dating Bio" bounty: one
// line, the funniest dating-app bio a robot vacuum cleaner would write
// about itself. Candidates considered: "I suck. Literally. Looking
// for someone who appreciates a man who cleans up after himself and
// never leaves." (the "I suck" opener is the first thing every
// entrant will write), "Professional floor-licker, 5'11\" in dog
// years, great at picking up dirt and emotionally unavailable
// furniture." (busy - three jokes fighting in one line), "Looking
// for love: I clean up nice, I never ghost (I just get stuck under
// the couch), and I always return to base." (good, but "never ghost"
// is a dating-app cliche), and "Sucks up everything, commits to
// nothing, circles back to the same spot 40 times. Swipe right if
// you like a project." (sharp, but it reads like a roast of the
// vacuum, not a bio it wrote). The winner sounds like the machine
// wrote it: it roams at 2 a.m. bumping into things - the most
// vacuum behaviour there is - always comes back to its dock, and
// closes on a dating-bio boast that is also a spec sheet: "Low
// maintenance, high suction." Running the program prints the line,
// and nothing else.

/** The funniest dating bio a robot vacuum could post, in one line. */
function bioLine(): string {
  // One line, 114 characters: a 2 a.m. roamer who always comes home to its dock.
  const line =
    "I roam your house at 2 a.m. bumping into things, and I always come back to my dock. Low maintenance, high suction.";
  return line;
}

console.log(bioLine());
