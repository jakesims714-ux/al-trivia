/*
  AL TRIVIA - game content
  4 general trivia categories (real questions, ready to use) plus
  ALL ABOUT ALEX, which is worth double points (200/400/600/800/1000
  instead of the usual 100/200/300/400/500).

  Edit ALL ABOUT ALEX with real content about Alex - replace the
  [fill in: ...] placeholders.

  "dailyDouble: true" marks a clue as worth double whatever it's listed as.
*/

const CATEGORIES = [
  {
    name: "SPORTS",
    clues: [
      { value: 100, clue: "What team did the Golden State Warriors defeat to win the 2022 NBA Championship?", answer: "Boston Celtics" },
      { value: 200, clue: "What country has won the most FIFA World Cup titles?", answer: "Brazil (5 titles)" },
      { value: 300, clue: "In the 1986 World Series, which Red Sox first baseman famously let a ground ball roll through his legs in Game 6?", answer: "Bill Buckner" },
      { value: 400, clue: "What golfer has the most major championship wins in history?", answer: "Jack Nicklaus (18 majors)" },
      { value: 500, clue: "What team did the 1972 Miami Dolphins beat in the Super Bowl to complete the only perfect NFL season ever?", answer: "The Washington Redskins", dailyDouble: true }
    ]
  },
  {
    name: "MOVIES AND TV",
    clues: [
      { value: 100, clue: "What is the name of the movie where the chick has three tits?", answer: "Total Recall" },
      { value: 200, clue: "In Breaking Bad, what is the street name for the meth Walter White produces?", answer: "Blue Sky (also accept \"Blue\")" },
      { value: 300, clue: "What film holds the record for most Academy Award wins, tied at 11 Oscars?", answer: "Ben-Hur, Titanic, and The Lord of the Rings: The Return of the King (accept any one)" },
      { value: 400, clue: "In The Wire, what Baltimore drug crew does the majority of Season 1 follow?", answer: "The Barksdale organization" },
      { value: 500, clue: "The movie Moneyball focuses on Billy Beane's underdog roster moves — but what superstar shortstop, who won the AL MVP that same 2002 season, was largely left out of the film?", answer: "Miguel Tejada" }
    ]
  },
  {
    name: "MUSIC",
    clues: [
      { value: 100, clue: "What band was Beyoncé a member of before going solo?", answer: "Destiny's Child" },
      { value: 200, clue: "What guitarist is known as \"Slowhand\" and played with the Yardbirds and Cream before his solo career?", answer: "Eric Clapton" },
      { value: 300, clue: "What rapper's debut album \"Ready to Die\" is widely considered one of the greatest hip-hop albums ever made, and what record label did he belong to?", answer: "The Notorious B.I.G. — Bad Boy Records" },
      { value: 400, clue: "What band recorded the original version of \"Twist and Shout\" before The Beatles made it famous?", answer: "The Top Notes (also accept The Isley Brothers)" },
      { value: 500, clue: "What Miles Davis album, released in 1959, is the best-selling jazz record of all time?", answer: "Kind of Blue", dailyDouble: true }
    ]
  },
  {
    name: "HISTORY",
    clues: [
      { value: 100, clue: "What war was fought between the North and South regions of the United States from 1861 to 1865?", answer: "The Civil War" },
      { value: 200, clue: "What ancient wonder of the world was located in Alexandria, Egypt?", answer: "The Lighthouse of Alexandria" },
      { value: 300, clue: "What European leader was exiled to the island of Elba in 1814 after his abdication?", answer: "Napoleon Bonaparte" },
      { value: 400, clue: "What was the name of the military operation that resulted in the D-Day landings on June 6, 1944?", answer: "Operation Overlord" },
      { value: 500, clue: "What Byzantine Emperor oversaw the codification of Roman law into what became known as the Corpus Juris Civilis?", answer: "Justinian I" }
    ]
  },
  {
    name: "ALL ABOUT ALEX",
    clues: [
      { value: 200, clue: "Where did Alex bust the first time he had sex?", answer: "Tits LOL" },
      { value: 400, clue: "How much creatine does Alex consume on a daily basis?", answer: "25 mgs (Loading phase)" },
      { value: 600, clue: "If Alex could have any superpower, what would it be?", answer: "Telekinesis" },
      { value: 800, clue: "When was the last time Alex shit his pants?", answer: "On a hike on Angels Rest" },
      { value: 1000, clue: "Why did Alex get suspended from school in the seventh grade?", answer: "Killed the class fish LOL" }
    ]
  }
];
