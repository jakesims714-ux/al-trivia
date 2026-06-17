# Al Trivia

A Jeopardy-style trivia game built for Alex's bachelor party (Sunriver, June 2026).

## Categories

- SPORTS, MOVIES AND TV, MUSIC, BEER AND BOOZE - general trivia, real questions
  already filled in and ready to play (100-500 point values)
- ALL ABOUT ALEX - worth double points (200-1000) since it's the marquee
  category. Currently has placeholder content - edit js/data.js to add real
  questions about Alex.

Two clues are marked as Daily Doubles (one in SPORTS, one in MUSIC) and are
worth double their listed value when claimed.

## Structure

- `index.html` - the page structure / layout
- `css/style.css` - all styling (pine green / amber / cream "Sunriver" theme)
- `js/data.js` - the categories and clues (EDIT THIS to add real content about Alex)
- `js/game.js` - game logic (board rendering, scoring, daily doubles)

## Running it

Just open `index.html` in a browser. No build step, no dependencies.

## Suggested starter prompt for Claude Code

Paste something like this to kick off your session:

> This is Al Trivia, a Jeopardy-style game for a bachelor party this weekend.
> The board is in index.html, styling in css/style.css, content in js/data.js,
> and game logic in js/game.js.
>
> I want to add:
> 1. Sound effects - the classic Jeopardy "thinking" music while a clue is open,
>    a ding for correct answers, and a buzzer sound when "nobody got it" is clicked
> 2. A host control mode - I want to run this from my phone (pick which tile,
>    reveal the answer, award points) while the board itself displays on a TV/laptop
>    for everyone to see, without showing the answer until I reveal it
> 3. A wager input for Daily Doubles instead of automatically doubling the value -
>    let me type in a custom wager amount when a Daily Double is revealed
> 4. A countdown timer (5-10 seconds) that starts when a clue is revealed, with a
>    sound when time runs out
> 5. A "Final Jeopardy" round - one big wager-based question at the end
>
> Let's start with #1 and #2 since those matter most for how we're using it.

## Notes for filling in js/data.js

Each clue needs a `clue` (what's read aloud) and an `answer` (what gets revealed
when the host clicks "Reveal answer"). The ALL ABOUT ALEX category still has
placeholder text marked with [fill in: ...] - swap those out for real content.
