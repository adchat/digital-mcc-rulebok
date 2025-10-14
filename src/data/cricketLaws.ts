export interface CricketLaw {
  number: number;
  title: string;
  description: string;
  details: string[];
  category: string;
}

export const cricketLaws: CricketLaw[] = [
  {
    number: 1,
    title: "The Players",
    category: "Playing Conditions",
    description: "Regulations concerning team composition, substitutes, and player conduct during the match.",
    details: [
      "A match is played between two sides, each of eleven players, one of whom shall be captain.",
      "By agreement a match may be played between sides of more or fewer than eleven players, but not more than eleven players may field at any time.",
      "The captain shall nominate his players in writing to one of the umpires before the toss.",
      "No player may be changed after the nomination without the consent of the opposing captain.",
      "Substitute fielders may be allowed in cases of injury, illness or other wholly acceptable reasons.",
    ]
  },
  {
    number: 2,
    title: "The Umpires",
    category: "Playing Conditions",
    description: "Powers, duties, and responsibilities of on-field umpires and match officials.",
    details: [
      "Before the match, umpires shall ascertain the hours of play and agree with both captains on the balls to be used.",
      "The umpires shall be the sole judges of fair and unfair play.",
      "The umpires shall intervene in case of unfair play.",
      "The umpires are not to order a player off the field except as provided for in Law 42.",
      "Either umpire shall call and signal No ball, Wide ball, Bye, Leg bye or Dead ball.",
    ]
  },
  {
    number: 3,
    title: "The Scorers",
    category: "Playing Conditions",
    description: "Guidelines for recording runs, dismissals, and maintaining accurate match records.",
    details: [
      "The scorers shall accept and acknowledge all instructions and signals given to them by the umpires.",
      "They shall record all runs scored, all wickets taken and, where appropriate, the number of overs bowled.",
      "The scorers shall frequently check to ensure that their records agree.",
      "Consultation between scorers and umpires on doubtful points is essential.",
    ]
  },
  {
    number: 4,
    title: "The Ball",
    category: "Playing Conditions",
    description: "Specifications for cricket ball weight, size, condition, and replacement protocols.",
    details: [
      "The ball shall weigh not less than 5.5 ounces/155.9 g, nor more than 5.75 ounces/163 g.",
      "The ball shall measure not less than 8.81 inches/22.4 cm, nor more than 9 inches/22.9 cm in circumference.",
      "The umpires shall retain possession of the match ball(s) throughout the duration of the match.",
      "Either umpire shall change the ball if it becomes unfit for play.",
      "The fielding captain or bowler may request the umpires to change the ball if they consider it to be unfit for play.",
    ]
  },
  {
    number: 5,
    title: "The Bat",
    category: "Playing Conditions",
    description: "Regulations governing bat dimensions, materials, and permissible modifications.",
    details: [
      "The bat shall not be more than 38 inches/96.52 cm in overall length.",
      "The bat shall not be more than 4.25 inches/10.8 cm in width.",
      "The blade of the bat shall be made solely of wood.",
      "All bats must be approved by the governing body.",
      "Bat damage or breakage should be brought to the umpire's attention immediately.",
    ]
  },
  {
    number: 6,
    title: "The Pitch",
    category: "Playing Conditions",
    description: "Standards for pitch preparation, dimensions, and maintenance during play.",
    details: [
      "The pitch is the area between the two sets of wickets, 22 yards/20.12 m in length and 10 feet/3.05 m in width.",
      "It is the responsibility of the umpires to make sure that the pitch is properly prepared.",
      "The pitch shall not be changed during the match.",
      "If damaged, the umpires shall determine whether the pitch is fit for play.",
      "No player may damage or cause damage to the pitch.",
    ]
  },
  {
    number: 7,
    title: "The Creases",
    category: "Playing Conditions",
    description: "Specifications for batting, bowling, and return crease markings and dimensions.",
    details: [
      "The bowling crease shall be marked in line with the stumps at each end.",
      "The popping crease shall be parallel to and 4 feet/1.22 m in front of the bowling crease.",
      "The return creases shall be at right angles to the popping crease at a distance of 4 feet 4 inches/1.32 m either side of the middle stump.",
      "The return creases shall be marked to a minimum of 8 feet/2.44 m behind the popping crease.",
    ]
  },
  {
    number: 8,
    title: "The Wickets",
    category: "Playing Conditions",
    description: "Regulations for stump and bail dimensions, placement, and putting down protocols.",
    details: [
      "The wickets shall be pitched opposite and parallel to each other at a distance of 22 yards/20.12 m between the centres of the two middle stumps.",
      "Each set of wickets shall be 9 inches/22.86 cm wide and shall consist of three wooden stumps with two wooden bails upon the top.",
      "The stumps shall be of equal and sufficient size to prevent the ball from passing between them.",
      "The bails shall be each 4 3/8 inches/11.1 cm in length.",
    ]
  },
  {
    number: 9,
    title: "Preparation and Maintenance of the Playing Area",
    category: "Conduct & Scoring",
    description: "Requirements for ground preparation, covers, and maintenance during matches.",
    details: [
      "The captains, the groundsman and the umpires are responsible for cooperation in ground preparation.",
      "The pitch must be protected from adverse weather conditions.",
      "Covers shall be removed as soon as conditions permit.",
      "The umpires shall be the final judges of the fitness of the pitch and outfield for play.",
    ]
  },
  {
    number: 10,
    title: "Covering the Pitch",
    category: "Conduct & Scoring",
    description: "Rules for using covers to protect the pitch from weather conditions.",
    details: [
      "The pitch shall be entirely protected from rain up to the commencement of play.",
      "During play, the pitch may only be covered in cases of rain or inclement weather.",
      "Covers shall be removed promptly when conditions allow.",
      "The umpires shall decide when covers should be used.",
    ]
  },
  {
    number: 11,
    title: "Intervals",
    category: "Conduct & Scoring",
    description: "Regulations for lunch, tea, drinks breaks, and interval durations.",
    details: [
      "An interval shall be either a lunch interval or a tea interval or a drinks interval.",
      "The interval between innings shall be 10 minutes, commencing from the close of an innings.",
      "Lunch and tea intervals shall be of the agreed duration.",
      "Drinks shall be taken as agreed by the captains and umpires.",
    ]
  },
  {
    number: 12,
    title: "Start of Play; Cessation of Play",
    category: "Conduct & Scoring",
    description: "Procedures for starting and stopping play, including scheduled and unscheduled interruptions.",
    details: [
      "The umpires shall satisfy themselves that all is ready for play before calling 'Play'.",
      "After an interval or interruption, the umpires shall resume play.",
      "At the scheduled time for close of play, the umpires shall call 'Time'.",
      "If conditions are unsuitable, play may be suspended.",
    ]
  },
  {
    number: 13,
    title: "Innings",
    category: "Conduct & Scoring",
    description: "Structure of innings, declarations, and forfeiture in different match formats.",
    details: [
      "A match shall be of one or two innings for each side according to agreement.",
      "The captain of the batting side may declare an innings closed at any time.",
      "A captain may forfeit either of his side's innings.",
      "The team batting first shall complete its innings before the other team bats.",
    ]
  },
  {
    number: 14,
    title: "The Follow-On",
    category: "Conduct & Scoring",
    description: "Conditions under which a team may be required to follow-on in multi-day cricket.",
    details: [
      "In a two-innings match, the side which bats first and leads by at least 200 runs in a five-day match shall have the option of requiring the other side to follow their innings.",
      "The same option is available with leads of 150 runs in a three or four day match, 100 runs in a two-day match and 75 runs in a one-day match.",
    ]
  },
  {
    number: 15,
    title: "Declaration and Forfeiture",
    category: "Conduct & Scoring",
    description: "Rules governing team captains' decisions to declare or forfeit innings.",
    details: [
      "The captain of the batting side may declare an innings closed when the ball is dead.",
      "A captain may forfeit either of his side's innings. A forfeited innings shall be considered as a completed innings.",
      "The captain may not forfeit his side's innings once play has started.",
    ]
  },
  {
    number: 16,
    title: "The Result",
    category: "Conduct & Scoring",
    description: "Determining match outcomes including wins, ties, draws, and no results.",
    details: [
      "A win is achieved when one side has scored more runs than the opposing side in their completed innings.",
      "A tie occurs when the scores are equal at the conclusion of play.",
      "A draw is when play is concluded and neither side has won.",
      "An abandoned match is one in which no result is reached.",
    ]
  },
  {
    number: 17,
    title: "The Over",
    category: "Conduct & Scoring",
    description: "Definition of an over, number of balls, and bowler rotation requirements.",
    details: [
      "The ball shall be bowled from each end alternately in overs of 6 balls.",
      "No bowler shall bowl two overs consecutively in the same innings.",
      "An over is not complete until 6 valid balls have been bowled.",
      "The umpire shall call 'Over' when 6 balls have been bowled.",
    ]
  },
  {
    number: 18,
    title: "Scoring Runs",
    category: "Innings",
    description: "Methods of scoring runs including boundaries, running between wickets, and extras.",
    details: [
      "A run is scored when the batsmen have run to each other's ends.",
      "Runs are scored whether the ball has been struck or not.",
      "Runs completed are allowed even if a boundary is scored.",
      "If a boundary is scored, the runs scored for the boundary shall be the only runs that count.",
    ]
  },
  {
    number: 19,
    title: "Boundaries",
    category: "Innings",
    description: "Boundary specifications, scoring, and fielder restrictions near boundaries.",
    details: [
      "The boundary shall be agreed by the captains and umpires before the toss.",
      "A boundary shall be scored when the ball touches or crosses the boundary line.",
      "6 runs shall be scored if the ball is struck and crosses the boundary without bouncing.",
      "4 runs shall be scored if the ball reaches the boundary after bouncing or rolling along the ground.",
    ]
  },
  {
    number: 20,
    title: "Dead Ball",
    category: "Innings",
    description: "Circumstances when the ball becomes dead and play is suspended.",
    details: [
      "The ball becomes dead when it is finally settled in the hands of the wicket-keeper or bowler.",
      "The ball shall be considered dead when a batsman is dismissed.",
      "The ball becomes dead when it becomes lodged in the clothing or equipment of a batsman or the umpire's clothing.",
      "Either umpire may call and signal Dead ball.",
    ]
  },
  {
    number: 21,
    title: "No Ball",
    category: "Innings",
    description: "Conditions constituting a no ball including front foot, height, and delivery violations.",
    details: [
      "A ball shall be deemed a No ball if the bowler's back foot lands beyond the return crease.",
      "The umpire shall call and signal No ball if the bowler's front foot lands beyond the popping crease.",
      "A ball that passes above the batsman's shoulder shall be called No ball.",
      "The penalty for a No ball is one run, plus any runs scored by the batsman.",
    ]
  },
  {
    number: 22,
    title: "Wide Ball",
    category: "Innings",
    description: "Definition of wide balls, penalties, and umpire signaling procedures.",
    details: [
      "If the bowler bowls a ball which passes wide of where the batsman is standing, it shall be called Wide ball.",
      "The umpire shall call and signal Wide ball.",
      "A penalty of one run shall be awarded for a Wide ball.",
      "Any runs completed by the batsmen or a boundary scored shall be credited as Wides.",
    ]
  },
  {
    number: 23,
    title: "Bye and Leg Bye",
    category: "Innings",
    description: "Scoring runs off the batsman's body or when the ball is not struck.",
    details: [
      "If the ball passes the batsman without touching his bat or person, runs may be scored as Byes.",
      "If the ball strikes the batsman's person (except the glove holding the bat), runs may be scored as Leg byes.",
      "Leg byes shall only be scored if the batsman has attempted to hit the ball or avoid being hit.",
      "The umpire shall signal Byes or Leg byes to the scorers.",
    ]
  },
  {
    number: 24,
    title: "Fielder's Absence; Substitutes",
    category: "Extras",
    description: "Rules for substitute fielders and runners for injured batsmen.",
    details: [
      "A substitute shall be allowed to field for any player who is injured during play or becomes ill.",
      "A substitute may not bat, bowl or act as captain.",
      "The umpires shall be informed when a substitute enters or leaves the field.",
      "A runner shall be allowed for a batsman who is injured during play and is unable to run.",
    ]
  },
  {
    number: 25,
    title: "Batsman's Innings; Runners",
    category: "Extras",
    description: "Retirement, runners for injured batsmen, and return to batting.",
    details: [
      "A batsman may retire at any time during his innings when the ball is dead.",
      "If a batsman retires due to illness or injury, he may resume his innings.",
      "If a batsman retires for any other reason, he may only resume his innings with the consent of the opposing captain.",
      "A runner must be a member of the batting side and must have batted or be eligible to bat.",
    ]
  },
  {
    number: 26,
    title: "Practice on the Field",
    category: "Extras",
    description: "Restrictions on batting and bowling practice during match play.",
    details: [
      "At no time on any day of the match shall there be any bowling or batting practice on the pitch.",
      "No practice may take place on the field if the umpires consider it could damage the pitch.",
      "Bowlers may have trial run-ups if the umpires are satisfied that it will not damage the pitch.",
    ]
  },
  {
    number: 27,
    title: "The Wicket-Keeper",
    category: "Extras",
    description: "Positioning restrictions and equipment requirements for wicket-keepers.",
    details: [
      "The wicket-keeper shall remain wholly behind the wicket until the ball has been delivered.",
      "If the wicket-keeper contravenes this Law, the umpire shall call and signal No ball.",
      "The wicket-keeper is the only fielder permitted to wear gloves and external leg guards.",
    ]
  },
  {
    number: 28,
    title: "The Fielder",
    category: "Wickets & Fielding",
    description: "Restrictions on fielder positioning, conduct, and protective equipment usage.",
    details: [
      "A fielder may field the ball with any part of his person.",
      "No fielder may encroach on the pitch without permission from the umpires.",
      "Fielders may use protective equipment, but it must not unduly obstruct the batsmen.",
      "The wicket-keeper is subject to special restrictions.",
    ]
  },
  {
    number: 29,
    title: "The Wicket is Down",
    category: "Wickets & Fielding",
    description: "Defining when a wicket is considered down for dismissal purposes.",
    details: [
      "The wicket is down if either the bails are completely removed or if one or more stumps are struck out of the ground.",
      "The wicket must be put down by the ball or by the hand or arm of a fielder holding the ball.",
      "If the bails have been removed, the wicket is down when a stump is struck out of the ground.",
    ]
  },
  {
    number: 30,
    title: "Batsman Out of His Ground",
    category: "Wickets & Fielding",
    description: "Rules determining when a batsman is considered in or out of the crease.",
    details: [
      "A batsman shall be considered out of his ground unless his bat or some part of his person is grounded behind the popping crease.",
      "If a batsman is out of his ground, he may be Run out or Stumped.",
    ]
  },
  {
    number: 31,
    title: "Appeals",
    category: "Wickets & Fielding",
    description: "Procedures for appealing dismissals and umpire decision-making.",
    details: [
      "The umpires shall not give a batsman out unless appealed to by a fielder.",
      "An appeal 'How's That?' shall cover all ways of being out.",
      "The umpire shall answer appeals as soon as possible.",
      "The umpire's decision is final.",
    ]
  },
  {
    number: 32,
    title: "Bowled",
    category: "Wickets & Fielding",
    description: "Dismissal when the ball hits the wicket after delivery.",
    details: [
      "The batsman is out Bowled if his wicket is put down by a ball delivered by the bowler.",
      "It is irrelevant whether the ball touches the bat or person of the batsman before striking the wicket.",
    ]
  },
  {
    number: 33,
    title: "Caught",
    category: "Wickets & Fielding",
    description: "Rules for catch dismissals including fair catches and boundary restrictions.",
    details: [
      "The batsman is out Caught if a ball delivered by the bowler is caught by a fielder before it touches the ground.",
      "A catch will be fair only if the ball is hugged to the body or held in the hand or hands of the fielder.",
      "A fielder may not have any part of his person in contact with the ground beyond the boundary when catching the ball.",
    ]
  },
  {
    number: 34,
    title: "Hit the Ball Twice",
    category: "Batting & Appeals",
    description: "Restrictions on striking the ball more than once to protect wicket or score runs.",
    details: [
      "The batsman is out Hit the ball twice if he willfully strikes the ball a second time.",
      "The batsman may strike the ball a second time solely to guard his wicket.",
      "The batsman may not score runs from a second strike of the ball except when protecting his wicket.",
    ]
  },
  {
    number: 35,
    title: "Hit Wicket",
    category: "Batting & Appeals",
    description: "Dismissal when batsman breaks wicket with body or equipment.",
    details: [
      "The batsman is out Hit wicket if his wicket is put down by his bat or person while he is in the act of receiving a ball or setting off for a run.",
      "This applies if the batsman breaks the wicket in setting off for a run or in avoiding a ball.",
    ]
  },
  {
    number: 36,
    title: "Leg Before Wicket (LBW)",
    category: "Batting & Appeals",
    description: "Complex rules for LBW dismissals including line, pitch, and impact criteria.",
    details: [
      "The batsman is out LBW if the ball strikes his person and would have hit the wicket.",
      "The ball must pitch in line with the stumps or on the off side.",
      "The point of impact must be in line with the stumps unless the batsman offers no stroke.",
      "The umpire must be satisfied that the ball would have hit the wicket.",
    ]
  },
  {
    number: 37,
    title: "Obstructing the Field",
    category: "Batting & Appeals",
    description: "Dismissal for willfully obstructing the opposing team's fielding efforts.",
    details: [
      "Either batsman is out Obstructing the field if he willfully obstructs the opposing side by word or action.",
      "The batsman may guard his wicket but must not willfully obstruct a fielder.",
    ]
  },
  {
    number: 38,
    title: "Run Out",
    category: "Batting & Appeals",
    description: "Dismissal when batsmen fail to make their ground while running.",
    details: [
      "Either batsman is out Run out if his wicket is put down by the opposing side while he is out of his ground and attempting a run.",
      "A batsman is not Run out if he has been within his ground and subsequently leaves it to avoid injury.",
    ]
  },
  {
    number: 39,
    title: "Stumped",
    category: "Batting & Appeals",
    description: "Wicket-keeper dismissal when batsman is out of crease without attempting run.",
    details: [
      "The batsman is out Stumped if the wicket-keeper puts down the wicket while the batsman is out of his ground.",
      "The batsman must not be attempting a run.",
      "The ball must have been delivered by the bowler.",
    ]
  },
  {
    number: 40,
    title: "Timed Out",
    category: "Batting & Appeals",
    description: "Dismissal when incoming batsman fails to be ready within required time.",
    details: [
      "An incoming batsman shall be out Timed out if he willfully takes more than 3 minutes to come in.",
      "The incoming batsman must be in position to receive the next ball within the allotted time.",
    ]
  },
  {
    number: 41,
    title: "Unfair Play",
    category: "Batting & Appeals",
    description: "Comprehensive rules against unfair tactics including ball tampering and time wasting.",
    details: [
      "The umpires are the sole judges of fair and unfair play.",
      "No player shall use any artificial substance to polish the ball.",
      "Players shall not deliberately damage the ball.",
      "Deliberate time wasting tactics are not permitted.",
      "Dangerous and unfair bowling must be immediately addressed by the umpires.",
    ]
  },
  {
    number: 42,
    title: "Players' Conduct",
    category: "Fair Play",
    description: "Spirit of cricket, acceptable conduct standards, and penalties for violations.",
    details: [
      "The captains are responsible for ensuring that play is conducted within the Spirit of Cricket.",
      "Players must respect umpires' decisions and authority.",
      "Showing dissent or arguing with umpires is prohibited.",
      "Players must not intimidate opponents or umpires.",
      "The umpires shall penalize any player who does not comply with these standards.",
      "Serious breaches may result in players being sent from the field.",
    ]
  }
];

export const lawCategories = [
  "Playing Conditions",
  "Conduct & Scoring",
  "Innings",
  "Extras",
  "Wickets & Fielding",
  "Batting & Appeals",
  "Fair Play"
];
