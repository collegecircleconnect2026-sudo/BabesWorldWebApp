/**
 * =============================================================================
 * LESSON CONTENT — safe for non-developers to edit
 * =============================================================================
 * A lesson is a list of slides. Each slide has:
 *
 *   title      the big heading on the slide
 *   body       the sentence(s) a grown-up (or the read-aloud button) reads
 *   prompt     an optional "talk about it" question, shown in a tinted box
 *   image      the picture: `src` is a file inside the `public` folder,
 *              `alt` describes the picture for screen readers (please fill it in!)
 *   readAloud  OPTIONAL. If present, this is what the read-aloud button speaks.
 *              If left out, it reads the title + body + prompt.
 *
 * To change lesson text: edit the words between the quotes.
 * To change a picture: drop your image into `public/images/lessons/...` and put
 * its path in `src` (for example "/images/lessons/feeling-forest/slide-1.png").
 * To add a slide: copy a whole `{ ... },` block and edit it.
 *
 * QUIZ: after the last slide, each lesson ends with a short quiz. Each
 * question has a `question`, a list of `choices`, the `answer` (the number of
 * the right choice, counting from 0) and an `explain` line shown afterwards.
 *
 * To add a NEW lesson: copy the whole "feeling-forest" block at the bottom,
 * give it a new id, then set that id as the `lessonId` of a world in
 * `src/data/worlds.ts`.
 * =============================================================================
 */

export type LessonSlide = {
  title: string;
  body: string;
  prompt?: string;
  image: { src: string; alt: string };
  readAloud?: string;
};

export type QuizQuestion = {
  question: string;
  choices: string[];
  /** Which choice is right, counting from 0. */
  answer: number;
  /** One friendly sentence shown after the child answers. */
  explain: string;
};

export type Lesson = {
  id: string;
  title: string;
  /** One line shown above the slides, e.g. who it's for / how long it takes. */
  subtitle: string;
  slides: LessonSlide[];
  /** Short check-in quiz shown after the last slide. */
  quiz: QuizQuestion[];
  /** One sentence shown on the "Great job!" screen. */
  wrapUp: string;
};

/** Sample lesson for Feeling Forest — placeholder art, real-ish copy. */
const feelingForest: Lesson = {
  id: "feeling-forest",
  title: "Naming My Feelings",
  subtitle: "Feeling Forest · sample lesson · about 5 minutes",
  slides: [
    {
      title: "Welcome to Feeling Forest",
      body: "In this forest, every animal has feelings — just like you. Today we will learn to name our feelings out loud.",
      prompt: "How are you feeling right now?",
      image: {
        src: "/images/lessons/feeling-forest/slide-1.svg",
        alt: "Placeholder illustration: a sunny forest path with friendly animals waving hello",
      },
    },
    {
      title: "Feelings live in our bodies",
      body: "When we feel something big, our body tells us first. Your tummy might flutter. Your face might get warm. Your hands might squeeze tight.",
      prompt: "Where do you feel things in your body?",
      image: {
        src: "/images/lessons/feeling-forest/slide-2.svg",
        alt: "Placeholder illustration: a child pointing to their tummy, heart and hands",
      },
    },
    {
      title: "Happy, sad, mad, scared",
      body: "Four feelings show up a lot: happy, sad, mad and scared. All of them are okay to have. None of them are bad.",
      prompt: "Can you make a happy face? Now a sad face!",
      image: {
        src: "/images/lessons/feeling-forest/slide-3.svg",
        alt: "Placeholder illustration: four cartoon faces showing happy, sad, mad and scared",
      },
    },
    {
      title: "Naming it helps",
      body: 'When we say "I feel sad," the feeling gets a little smaller and easier to carry. Naming a feeling is a brave, healthy choice.',
      prompt: 'Try it: "I feel ______ because ______."',
      image: {
        src: "/images/lessons/feeling-forest/slide-4.svg",
        alt: "Placeholder illustration: a rabbit telling a friend how it feels while the friend listens",
      },
    },
    {
      title: "Tell a helper",
      body: "If a feeling is too big to carry alone, tell a grown-up you trust. Helpers want to listen — that is their favourite job.",
      prompt: "Who are two grown-ups you could tell?",
      image: {
        src: "/images/lessons/feeling-forest/slide-5.svg",
        alt: "Placeholder illustration: a child talking with a trusted adult under a big tree",
      },
    },
  ],
  quiz: [
    {
      question: "Which of these is a feeling?",
      choices: ["A tree", "Happy", "A backpack"],
      answer: 1,
      explain: "Happy is a feeling. Sad, mad and scared are feelings too.",
    },
    {
      question: "Is it okay to feel mad sometimes?",
      choices: ["Yes — all feelings are okay", "No — mad is a bad feeling"],
      answer: 0,
      explain: "Every feeling is okay to have. What matters is what we do next.",
    },
    {
      question: "A feeling is too big to carry alone. What can you do?",
      choices: ["Hide it", "Tell a grown-up you trust", "Pretend it isn't there"],
      answer: 1,
      explain: "Helpers want to listen. Telling someone makes big feelings smaller.",
    },
  ],
  wrapUp: "Feelings are easier to carry when we name them out loud.",
};

/** Sample lesson for Helping Harbor — placeholder art and copy. */
const helpingHarbor: Lesson = {
  id: "helping-harbor",
  title: "Finding My Helpers",
  subtitle: "Helping Harbor · sample lesson · about 5 minutes",
  slides: [
    {
      title: "Welcome to Helping Harbor",
      body: "The lighthouse at Helping Harbor shines so every boat can find its way home. Today we will find the helpers who light the way for us.",
      prompt: "What do you think a helper does?",
      image: {
        src: "/images/lessons/helping-harbor/slide-1.svg",
        alt: "Placeholder illustration: a lighthouse shining over a sunny harbor",
      },
    },
    {
      title: "Helpers are all around",
      body: "Parents, grandparents, teachers, coaches, doctors and school counselors are all helpers. They keep us safe and help us learn.",
      prompt: "Name one helper at home and one at school.",
      image: {
        src: "/images/lessons/helping-harbor/slide-2.svg",
        alt: "Placeholder illustration: a group of friendly grown-ups waving from the dock",
      },
    },
    {
      title: "Big problems need big helpers",
      body: "Some problems are small, like a lost pencil. Some are big, like feeling unsafe or someone hurting you. Big problems always go to a grown-up.",
      prompt: "Is a scraped knee a small problem or a big one?",
      image: {
        src: "/images/lessons/helping-harbor/slide-3.svg",
        alt: "Placeholder illustration: a small boat and a big ship side by side",
      },
    },
    {
      title: "How to ask for help",
      body: 'Look at the helper, use a clear voice and say what happened: "I need help. Something is wrong." If the first helper is busy, find another one.',
      prompt: 'Practise it: "I need help because ______."',
      image: {
        src: "/images/lessons/helping-harbor/slide-4.svg",
        alt: "Placeholder illustration: a child talking with a lighthouse keeper",
      },
    },
    {
      title: "Being a helper too",
      body: "You can be a helper for your friends! You can listen, be kind, and walk with them to a grown-up when they need one.",
      prompt: "How could you help a friend who looks sad?",
      image: {
        src: "/images/lessons/helping-harbor/slide-5.svg",
        alt: "Placeholder illustration: two friends walking together toward the lighthouse",
      },
    },
  ],
  quiz: [
    {
      question: "Who is a helper?",
      choices: ["A teacher", "A stranger online", "A cartoon on TV"],
      answer: 0,
      explain: "Teachers, parents and counselors are trusted helpers.",
    },
    {
      question: "Someone is hurting you. What kind of problem is that?",
      choices: ["A small problem", "A big problem — tell a grown-up"],
      answer: 1,
      explain: "Big problems always go to a grown-up you trust.",
    },
    {
      question: "The first helper you ask is too busy. What should you do?",
      choices: ["Give up", "Find another helper", "Keep it a secret"],
      answer: 1,
      explain: "Keep asking until a helper listens. You deserve help.",
    },
  ],
  wrapUp: "There is always a helper ready to light the way.",
};

/** Sample lesson for Decision Delta — placeholder art and copy. */
const decisionDelta: Lesson = {
  id: "decision-delta",
  title: "Stop, Think, Choose",
  subtitle: "Decision Delta · sample lesson · about 5 minutes",
  slides: [
    {
      title: "Welcome to Decision Delta",
      body: "At Decision Delta the river splits into lots of little streams. Every stream is a different choice — and we get to pick which way to go.",
      prompt: "What is one choice you made today?",
      image: {
        src: "/images/lessons/decision-delta/slide-1.svg",
        alt: "Placeholder illustration: a river splitting into many streams",
      },
    },
    {
      title: "Stop",
      body: "Before a big choice, stop. Take one slow breath in through your nose and out through your mouth. Stopping gives your brain time to catch up.",
      prompt: "Let's try one slow breath together.",
      image: {
        src: "/images/lessons/decision-delta/slide-2.svg",
        alt: "Placeholder illustration: a stop sign beside the riverbank",
      },
    },
    {
      title: "Think",
      body: "Ask yourself: Is it safe? Is it kind? Would my helpers be okay with it? Think about what might happen next.",
      prompt: "What questions can you ask before you choose?",
      image: {
        src: "/images/lessons/decision-delta/slide-3.svg",
        alt: "Placeholder illustration: a child thinking with a thought bubble",
      },
    },
    {
      title: "Choose",
      body: "Now pick the choice that is safe, kind and healthy. Even when friends choose something else, you can choose what is right for you.",
      prompt: 'Practise saying: "No thanks, I choose ______."',
      image: {
        src: "/images/lessons/decision-delta/slide-4.svg",
        alt: "Placeholder illustration: a canoe paddling down one bright stream",
      },
    },
    {
      title: "Check how it went",
      body: "Afterwards, check: How did that choice feel? If it didn't go well, that's okay — every choice helps us learn for next time.",
      prompt: "What is a good choice you are proud of?",
      image: {
        src: "/images/lessons/decision-delta/slide-5.svg",
        alt: "Placeholder illustration: a child smiling on the riverbank at sunset",
      },
    },
  ],
  quiz: [
    {
      question: "What is the first step before a big choice?",
      choices: ["Choose fast", "Stop and breathe", "Ask a friend to choose"],
      answer: 1,
      explain: "Stopping first gives your brain time to think.",
    },
    {
      question: "Which question helps you think about a choice?",
      choices: ["Is it safe and kind?", "Is it the fastest?", "Will it look cool?"],
      answer: 0,
      explain: "Safe, kind and healthy choices are the strongest ones.",
    },
    {
      question: "A choice didn't go well. What now?",
      choices: ["Learn from it for next time", "Never choose again"],
      answer: 0,
      explain: "Every choice teaches us something. You can try again.",
    },
  ],
  wrapUp: "Stop, think, choose — you are the captain of your own canoe.",
};

/* =============================================================================
 * PLACEHOLDER LESSONS — one for every other stop on the map.
 * These are short stand-ins (3 slides + 2 quiz questions) until the real
 * BABES curriculum is loaded. Replace the words, add slides, swap the art.
 * `art("coping-canyon", 1, "...")` points at
 * public/images/lessons/coping-canyon/slide-1.svg.
 * ============================================================================= */

function art(worldId: string, n: number, alt: string) {
  return {
    src: `/images/lessons/${worldId}/slide-${n}.svg`,
    alt: `Placeholder illustration: ${alt}`,
  };
}

const copingCanyon: Lesson = {
  id: "coping-canyon",
  title: "Climbing Through Hard Days",
  subtitle: "Coping Canyon · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Coping Canyon",
      body: "Some days feel steep and rocky, like climbing a canyon wall. Everybody has hard days — and everybody can learn ways to climb through them.",
      prompt: "What makes a day feel hard for you?",
      image: art("coping-canyon", 1, "a tall rocky canyon under a bright sun"),
    },
    {
      title: "Healthy ways to cope",
      body: "When things get hard, we can take slow breaths, go for a walk, draw, listen to music or talk to someone we trust. These are healthy ways to cope.",
      prompt: "Which healthy way would you try first?",
      image: art("coping-canyon", 2, "a child taking a deep breath on a canyon trail"),
    },
    {
      title: "Don't bottle it up",
      body: "Hiding hard feelings is like carrying heavy rocks in your backpack. Sharing them with a helper makes the climb lighter.",
      prompt: "Who could help you carry a heavy feeling?",
      image: art("coping-canyon", 3, "a backpack being emptied of heavy rocks"),
    },
  ],
  quiz: [
    {
      question: "Which is a healthy way to cope with a hard day?",
      choices: ["Take slow, deep breaths", "Keep it all inside", "Break something"],
      answer: 0,
      explain: "Slow breaths calm your body so you can think clearly.",
    },
    {
      question: "Why should we share hard feelings?",
      choices: ["It makes them lighter to carry", "It doesn't help at all"],
      answer: 0,
      explain: "Talking with a helper makes big feelings smaller.",
    },
  ],
  wrapUp: "Every hard day can be climbed one healthy step at a time.",
};

const divergentPaths: Lesson = {
  id: "divergent-paths",
  title: "Which Way Should I Go?",
  subtitle: "Divergent Paths · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Divergent Paths",
      body: "The red roads of BABES World split again and again. Each fork in the road is a choice — and different paths lead to different places.",
      prompt: "Can you think of a time you had to choose?",
      image: art("divergent-paths", 1, "a signpost where two roads split"),
    },
    {
      title: "Look down the road",
      body: "Before you pick a path, look ahead. Ask: Where does this path lead? Will it keep me safe and healthy?",
      prompt: "What might be at the end of a healthy path?",
      image: art("divergent-paths", 2, "a child looking down a winding road"),
    },
    {
      title: "It's never too late to turn around",
      body: "If you notice you are on a path that doesn't feel right, you can stop and turn around. Choosing a better path is always brave.",
      prompt: "Who can help you find your way back?",
      image: art("divergent-paths", 3, "a child turning back toward a bright road"),
    },
  ],
  quiz: [
    {
      question: "What should you do at a fork in the road?",
      choices: ["Look ahead and think", "Run without looking"],
      answer: 0,
      explain: "Looking ahead helps you pick the path that's right for you.",
    },
    {
      question: "You took a path that doesn't feel right. What can you do?",
      choices: ["Keep going anyway", "Stop and turn around"],
      answer: 1,
      explain: "It's never too late to choose a better path.",
    },
  ],
  wrapUp: "Every fork in the road is a chance to choose well.",
};

const preventionPlace: Lesson = {
  id: "prevention-place",
  title: "Good Habits, Starting Now",
  subtitle: "Prevention Place · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Prevention Place",
      body: "Prevention means stopping a problem before it starts. Good habits are like gifts we give our future selves.",
      prompt: "What is one good habit you already have?",
      image: art("prevention-place", 1, "a gift-wrapped house with a bow on top"),
    },
    {
      title: "Taking care of my body",
      body: "Healthy food, water, sleep and play keep our bodies strong. Medicine only comes from a trusted grown-up, never from a friend or a stranger.",
      prompt: "Who is allowed to give you medicine?",
      image: art("prevention-place", 2, "a glass of water, an apple and a bed"),
    },
    {
      title: "Saying no to harmful things",
      body: "Some things — like cigarettes, vaping, alcohol and drugs — can hurt growing bodies and brains. We can say no and walk away.",
      prompt: 'Practise saying: "No thanks, that\'s not for me."',
      image: art("prevention-place", 3, "a child confidently holding up a hand to say no"),
    },
  ],
  quiz: [
    {
      question: "Who should give you medicine?",
      choices: ["A friend at school", "A trusted grown-up", "Anyone who offers"],
      answer: 1,
      explain: "Only trusted grown-ups, like a parent or nurse, give medicine.",
    },
    {
      question: "What does prevention mean?",
      choices: ["Stopping a problem before it starts", "Fixing a problem later"],
      answer: 0,
      explain: "Good habits now help prevent problems later.",
    },
  ],
  wrapUp: "Good habits today are a gift to your future self.",
};

const clinicians: Lesson = {
  id: "clinicians",
  title: "BABES in Care Settings",
  subtitle: "Clinicians · placeholder guide for grown-ups · about 4 minutes",
  slides: [
    {
      title: "For counselors and clinicians",
      body: "BABES gives counselors and health professionals a friendly, story-based way to talk with children about feelings, choices and staying healthy.",
      prompt: "Where could BABES fit into your sessions?",
      image: art("clinicians", 1, "a clipboard with a heart on it"),
    },
    {
      title: "Start with the characters",
      body: "Buttons, Bows and friends help children open up. Kids often find it easier to talk about a puppet's feelings before their own.",
      prompt: "Which character might help a shy child open up?",
      image: art("clinicians", 2, "puppet friends sitting in a cozy office"),
    },
    {
      title: "Bring families in",
      body: "Each lesson ends with a talk-about-it question families can use at home, so the learning continues after the visit.",
      prompt: "How could you share lessons with families?",
      image: art("clinicians", 3, "a family reading together at home"),
    },
  ],
  quiz: [
    {
      question: "Why do the BABES characters help in sessions?",
      choices: [
        "Kids can talk about a character's feelings first",
        "They replace the counselor",
      ],
      answer: 0,
      explain: "Characters give children a safe way to start talking.",
    },
    {
      question: "How does learning continue at home?",
      choices: ["Talk-about-it questions for families", "It doesn't"],
      answer: 0,
      explain: "Every lesson includes questions families can use together.",
    },
  ],
  wrapUp: "Placeholder guide — the full clinician toolkit arrives with the complete platform.",
};

const educators: Lesson = {
  id: "educators",
  title: "BABES in the Classroom",
  subtitle: "Educators · placeholder guide for grown-ups · about 4 minutes",
  slides: [
    {
      title: "For teachers",
      body: "BABES lessons are short, visual and built for circle time or a class screen — from preschool through 12th grade.",
      prompt: "When in your school day could a 5-minute lesson fit?",
      image: art("educators", 1, "a bright red apple on a teacher's desk"),
    },
    {
      title: "Read-aloud for every reader",
      body: "Each slide has a read-aloud button, so early readers and English learners can follow along while you lead the discussion.",
      prompt: "Which students would benefit from read-aloud?",
      image: art("educators", 2, "a class listening together"),
    },
    {
      title: "Check what stuck",
      body: "A quick quiz at the end of each lesson shows what students understood, so you know what to revisit.",
      prompt: "How might you use quiz results in class?",
      image: art("educators", 3, "a checklist with gold stars"),
    },
  ],
  quiz: [
    {
      question: "How long is a typical BABES lesson?",
      choices: ["About 5 minutes", "A full hour"],
      answer: 0,
      explain: "Lessons are short enough for circle time or a class break.",
    },
    {
      question: "What helps early readers follow along?",
      choices: ["The read-aloud button", "Smaller text"],
      answer: 0,
      explain: "Read-aloud lets every child follow the slides.",
    },
  ],
  wrapUp: "Placeholder guide — the full educator toolkit arrives with the complete platform.",
};

const childrensAdventure: Lesson = {
  id: "childrens-adventure",
  title: "My BABES Adventure",
  subtitle: "Children's Adventure · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Pack your backpack!",
      body: "You're going on an adventure through BABES World. Every stop teaches you something new about feelings, friends and good choices.",
      prompt: "Which stop on the map do you want to visit first?",
      image: art("childrens-adventure", 1, "a bright backpack ready for an adventure"),
    },
    {
      title: "Bring your tools",
      body: "On this adventure you'll carry special tools: naming feelings, stopping to think, and asking for help.",
      prompt: "Which tool do you think you'll use the most?",
      image: art("childrens-adventure", 2, "a backpack with tools spilling out"),
    },
    {
      title: "Friends along the way",
      body: "Buttons, Bows and all their friends will be with you at every stop. You never have to explore alone.",
      prompt: "Who would you bring on your adventure?",
      image: art("childrens-adventure", 3, "friends walking a trail together"),
    },
  ],
  quiz: [
    {
      question: "Which is a BABES adventure tool?",
      choices: ["Naming my feelings", "Keeping secrets"],
      answer: 0,
      explain: "Naming feelings is one of the strongest tools you can carry.",
    },
    {
      question: "Do you have to explore BABES World alone?",
      choices: ["Yes", "No — friends come too"],
      answer: 1,
      explain: "Buttons, Bows and friends are with you at every stop.",
    },
  ],
  wrapUp: "Your adventure is just beginning — pick your next stop on the map!",
};

const communityActivists: Lesson = {
  id: "community-activists",
  title: "Champions in the Neighbourhood",
  subtitle: "Community/Activists · placeholder guide for grown-ups · about 4 minutes",
  slides: [
    {
      title: "For community champions",
      body: "Volunteers, neighbours and local leaders carry the prevention message beyond the classroom — at events, block clubs and community centres.",
      prompt: "Where in your community do children gather?",
      image: art("community-activists", 1, "a megaphone sharing good news"),
    },
    {
      title: "Spread the word",
      body: "Share BABES at events like Noel Night, back-to-school drives and church gatherings. Families can sign up for updates right on this site.",
      prompt: "Which upcoming event could feature BABES?",
      image: art("community-activists", 2, "a community fair with balloons"),
    },
    {
      title: "Be a safe grown-up",
      body: "Kids notice the grown-ups around them. Being kind, present and drug-free shows children what healthy looks like.",
      prompt: "How can you be a safe grown-up this week?",
      image: art("community-activists", 3, "a neighbour waving to children"),
    },
  ],
  quiz: [
    {
      question: "Where can community champions share BABES?",
      choices: ["Local events and gatherings", "Nowhere outside school"],
      answer: 0,
      explain: "Prevention works best when the whole community joins in.",
    },
    {
      question: "What do kids learn from the grown-ups around them?",
      choices: ["What healthy looks like", "Nothing at all"],
      answer: 0,
      explain: "Children learn by watching the adults they trust.",
    },
  ],
  wrapUp: "Placeholder guide — the full community toolkit arrives with the complete platform.",
};

const peerPressurePier: Lesson = {
  id: "peer-pressure-pier",
  title: "Saying No and Keeping Friends",
  subtitle: "Peer Pressure Pier · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Peer Pressure Pier",
      body: "Peer pressure is when friends push you to do something. Sometimes it's okay, like trying a new game. Sometimes it's not safe.",
      prompt: "Has a friend ever pushed you to do something?",
      image: art("peer-pressure-pier", 1, "a speech bubble saying no thanks over the water"),
    },
    {
      title: "Ways to say no",
      body: 'You can say "No thanks," suggest something else to do, or simply walk away. A real friend will respect your choice.',
      prompt: 'Practise: "No thanks — want to do ______ instead?"',
      image: art("peer-pressure-pier", 2, "two friends on a boardwalk choosing a new game"),
    },
    {
      title: "Stick with good friends",
      body: "Good friends make you feel safe and never push you to hurt yourself or others. If someone keeps pushing, tell a grown-up.",
      prompt: "What makes someone a good friend?",
      image: art("peer-pressure-pier", 3, "friends fishing together at the end of a pier"),
    },
  ],
  quiz: [
    {
      question: "A friend pushes you to try something unsafe. What can you say?",
      choices: ['"No thanks"', '"Okay, I guess"'],
      answer: 0,
      explain: "You can always say no to something that isn't safe.",
    },
    {
      question: "What does a real friend do when you say no?",
      choices: ["Respects your choice", "Keeps pushing"],
      answer: 0,
      explain: "Real friends respect your choices.",
    },
  ],
  wrapUp: "Saying no to unsafe things is a superpower — and good friends will cheer you on.",
};

const prizesGalore: Lesson = {
  id: "prizes-galore",
  title: "Celebrating Good Choices",
  subtitle: "Prizes Galore · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Prizes Galore",
      body: "This is where we celebrate! Every brave step and good choice in BABES World deserves a cheer.",
      prompt: "What is a good choice you made this week?",
      image: art("prizes-galore", 1, "a shining gold trophy with a star"),
    },
    {
      title: "Proud of me",
      body: "The best prize is the proud feeling inside when you do the right thing — even when it's hard.",
      prompt: 'Finish the sentence: "I am proud of myself for ______."',
      image: art("prizes-galore", 2, "a child holding a medal and smiling"),
    },
    {
      title: "Cheer for others",
      body: "When a friend makes a good choice, tell them! Cheering for others helps everyone keep choosing well.",
      prompt: "Who could you cheer for today?",
      image: art("prizes-galore", 3, "friends cheering with confetti"),
    },
  ],
  quiz: [
    {
      question: "What's the best prize for a good choice?",
      choices: ["Feeling proud inside", "Candy every time"],
      answer: 0,
      explain: "Being proud of yourself lasts longer than any prize.",
    },
    {
      question: "A friend made a good choice. What can you do?",
      choices: ["Cheer for them", "Ignore it"],
      answer: 0,
      explain: "Cheering helps everyone keep choosing well.",
    },
  ],
  wrapUp: "Every good choice is worth celebrating — including yours!",
};

const partyPark: Lesson = {
  id: "party-park",
  title: "Safe and Healthy Fun",
  subtitle: "Party Park · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Party Park",
      body: "Balloons, games and music! Party Park is all about having fun in ways that keep everyone safe and healthy.",
      prompt: "What is your favourite way to have fun?",
      image: art("party-park", 1, "colourful balloons floating over a park"),
    },
    {
      title: "Fun without harmful things",
      body: "We don't need anything harmful to have a great time. Dancing, games, snacks and friends are what make a party fun.",
      prompt: "Name three things that make a party great.",
      image: art("party-park", 2, "kids dancing and playing games"),
    },
    {
      title: "Know your safe grown-up",
      body: "At any party or event, know which grown-up you can go to if something feels wrong — and it's always okay to ask to go home.",
      prompt: "Who is your safe grown-up at a party?",
      image: art("party-park", 3, "a child holding a grown-up's hand at a party"),
    },
  ],
  quiz: [
    {
      question: "What makes a party fun?",
      choices: ["Friends, games and music", "Harmful things"],
      answer: 0,
      explain: "The best fun is safe and healthy fun.",
    },
    {
      question: "Something feels wrong at a party. What can you do?",
      choices: ["Find your safe grown-up", "Keep it to yourself"],
      answer: 0,
      explain: "It's always okay to get help or ask to go home.",
    },
  ],
  wrapUp: "The best parties are the ones where everyone stays safe.",
};

const teenInstitute: Lesson = {
  id: "teen-institute",
  title: "Teens Who Lead",
  subtitle: "Teen Institute · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Teen Institute",
      body: "Teen Institute trains older students to become leaders and mentors who help younger kids through BABES World.",
      prompt: "What makes someone a good leader?",
      image: art("teen-institute", 1, "a graduation cap with a gold tassel"),
    },
    {
      title: "Younger kids are watching",
      body: "Little brothers, sisters and neighbours look up to teens. The choices you make show them what's possible.",
      prompt: "Who looks up to you?",
      image: art("teen-institute", 2, "a teen walking beside a younger child"),
    },
    {
      title: "Leading by example",
      body: "Leaders stay drug-free, speak up when something is wrong, and help others find support. You can start leading today.",
      prompt: "What is one way you could lead this week?",
      image: art("teen-institute", 3, "a teen speaking to a small group"),
    },
  ],
  quiz: [
    {
      question: "Who learns from the choices teens make?",
      choices: ["Younger kids who look up to them", "Nobody"],
      answer: 0,
      explain: "Younger kids watch and learn from older students.",
    },
    {
      question: "Which is leading by example?",
      choices: ["Speaking up when something is wrong", "Going along with anything"],
      answer: 0,
      explain: "Leaders speak up and help others find support.",
    },
  ],
  wrapUp: "Leadership starts with the choices you make every day.",
};

const safeCity: Lesson = {
  id: "safe-city",
  title: "Everyday Healthy Routines",
  subtitle: "Safe City · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "Welcome to Safe City",
      body: "In Safe City, healthy habits and good choices are part of everyday life — at home, at school and around town.",
      prompt: "What helps you feel safe at home?",
      image: art("safe-city", 1, "a bright little city with a shining sun"),
    },
    {
      title: "Safe places, safe people",
      body: "Safe places include home, school and the library. Safe people include family, teachers and community helpers like nurses and firefighters.",
      prompt: "Name a safe place and a safe person in your town.",
      image: art("safe-city", 2, "friendly buildings along a city street"),
    },
    {
      title: "My daily routine",
      body: "Waking up, eating breakfast, learning, playing, and getting good sleep — healthy routines help our brains and bodies grow strong.",
      prompt: "What is your favourite part of your day?",
      image: art("safe-city", 3, "a sun rising and setting over the city"),
    },
  ],
  quiz: [
    {
      question: "Which is a safe person?",
      choices: ["A teacher", "A stranger who offers you something"],
      answer: 0,
      explain: "Teachers, family and community helpers are safe people.",
    },
    {
      question: "Why are healthy routines important?",
      choices: ["They help us grow strong", "They don't matter"],
      answer: 0,
      explain: "Routines help our brains and bodies stay healthy.",
    },
  ],
  wrapUp: "Healthy routines make every day a little safer.",
};

const buildingACommunity: Lesson = {
  id: "building-a-community",
  title: "It Takes a Whole Community",
  subtitle: "Building a Community · placeholder lesson · about 4 minutes",
  slides: [
    {
      title: "The BABES rainbow",
      body: "The BABES rainbow has seven colours: Families, Schools, Social Agencies, Churches, Media, Business and Government — all working together.",
      prompt: "Which part of the rainbow are you in?",
      image: art("building-a-community", 1, "a bright rainbow arching over the town"),
    },
    {
      title: "Everyone has a part",
      body: "Families teach at home, schools teach in class, churches and agencies support families, and businesses, media and government help spread the message.",
      prompt: "How does your family help your community?",
      image: art("building-a-community", 2, "people from every part of town holding hands"),
    },
    {
      title: "A drug-free community",
      body: "When every colour of the rainbow works together, we build a community where kids can grow up safe, healthy and drug-free.",
      prompt: "What is one thing you can do to help?",
      image: art("building-a-community", 3, "a rainbow leading to a happy neighbourhood"),
    },
  ],
  quiz: [
    {
      question: "Which of these is part of the BABES rainbow?",
      choices: ["Families", "Video games"],
      answer: 0,
      explain: "Families are the first colour of the BABES rainbow.",
    },
    {
      question: "What is the rainbow's goal?",
      choices: ["A drug-free community", "A bigger playground"],
      answer: 0,
      explain: "Every colour works together toward a drug-free community.",
    },
  ],
  wrapUp: "It takes every colour of the rainbow to build a healthy community.",
};

/** Every lesson on the site, looked up by id. */
export const lessons: Record<string, Lesson> = {
  "feeling-forest": feelingForest,
  "helping-harbor": helpingHarbor,
  "decision-delta": decisionDelta,
  "coping-canyon": copingCanyon,
  "divergent-paths": divergentPaths,
  "prevention-place": preventionPlace,
  clinicians,
  educators,
  "childrens-adventure": childrensAdventure,
  "community-activists": communityActivists,
  "peer-pressure-pier": peerPressurePier,
  "prizes-galore": prizesGalore,
  "party-park": partyPark,
  "teen-institute": teenInstitute,
  "safe-city": safeCity,
  "building-a-community": buildingACommunity,
};

/** Helper used by the lesson viewer. */
export function getLesson(id: string | null | undefined): Lesson | undefined {
  if (!id) return undefined;
  return lessons[id];
}
