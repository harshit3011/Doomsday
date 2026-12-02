import type { Title } from './types'

/**
 * Every title in Disney+'s "Countdown to Avengers: Doomsday" collection (marked with
 * disneyPlusOrder) plus optional extras. All summaries are original writing.
 * Runtimes are approximate; series runtimes are whole-season totals.
 */
export const titles: Title[] = [
  {
    slug: 'x-men',
    title: 'X-Men',
    releaseDate: '2000-07-14',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 104,
    disneyPlusOrder: 1,
    storyOrder: 2,
    setting: 'Early 2000s, on the original X-Men Earth (a different universe from the main MCU)',
    premise:
      'A runaway teenager whose touch hurts people and a gruff loner with metal claws find their way to a school for gifted youngsters, just as a powerful mutant plans to make the world fear his kind.',
    spoilers: [
      'Rogue and Logan are rescued by Professor Charles Xavier’s X-Men and taken to his school. Meanwhile Magneto, Xavier’s old friend and rival, has built a machine that can force mutation on ordinary people. He tests it on an anti-mutant senator, who later dies when his altered body breaks down.',
      'Magneto plans to fire the machine over a world summit near the Statue of Liberty, but powering it would kill him, so he kidnaps Rogue to channel his abilities into her instead. The X-Men fight his Brotherhood (Mystique, Sabretooth and Toad) on the statue. Logan wrecks the machine and saves Rogue by passing his healing ability into her.',
      'Magneto is locked in a plastic prison, but Mystique is still free and has taken the dead senator’s place. Xavier points Logan toward a military site at Alkali Lake that may hold answers about his past.',
    ],
    keyCharacters: [
      { name: 'Professor Charles Xavier', note: 'Telepath who runs the school; believes humans and mutants can coexist.' },
      { name: 'Magneto', note: 'Master of magnetism and a Holocaust survivor who expects humanity to turn on mutants.' },
      { name: 'Cyclops', note: 'Field leader of the X-Men.' },
      { name: 'Mystique', note: 'Shapeshifter and Magneto’s most loyal ally.' },
      { name: 'Logan / Wolverine', note: 'Healing factor and claws; remembers nothing of his past.' },
    ],
    doomsdayThreads: [
      'Patrick Stewart (Xavier), Ian McKellen (Magneto), James Marsden (Cyclops) and Rebecca Romijn (Mystique) are all confirmed for Doomsday, so this is where their versions of these characters start.',
      'The Xavier and Magneto partnership, two old friends on opposite sides, is the emotional core of this universe.',
    ],
  },
  {
    slug: 'x2',
    title: 'X2',
    releaseDate: '2003-05-02',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 134,
    disneyPlusOrder: 2,
    storyOrder: 3,
    setting: 'Shortly after X-Men, same universe',
    premise:
      'After a mutant attacks the White House, a military scientist with a grudge gets permission to go after Xavier’s school, and the X-Men have to work with their enemies to survive.',
    spoilers: [
      'The White House attacker turns out to be Nightcrawler, a gentle teleporter who was under mind control. The man behind it is Colonel William Stryker, who raids the school, captures Xavier and plans to use a copy of Xavier’s mutant-finding machine, Cerebro, to kill every mutant on Earth.',
      'Mystique breaks Magneto out of prison, and the two groups form an uneasy alliance. Logan learns that Stryker is the man who put metal in his bones. At Stryker’s base under Alkali Lake, Magneto turns the plan around so that Cerebro would kill every ordinary human instead, and the X-Men have to stop that too.',
      'The dam starts to burst. Jean Grey stays behind to hold back the water and lift the escape jet, and she is lost in the flood. Xavier warns the President that mutants will not stay hidden. A final shot over the lake hints that Jean may not be gone.',
    ],
    keyCharacters: [
      { name: 'Nightcrawler', note: 'Teleporter and man of faith; joins the X-Men here.' },
      { name: 'William Stryker', note: 'Military scientist who wants mutants wiped out.' },
      { name: 'Jean Grey', note: 'Telepath whose growing power shapes the ending.' },
      { name: 'Magneto & Mystique', note: 'Temporary allies whose own agenda is never far away.' },
    ],
    doomsdayThreads: [
      'Alan Cumming returns as Nightcrawler in Doomsday, and this film introduced him.',
      'It is the clearest look at how this X-Men world treats the human-versus-mutant conflict that these characters carry into the MCU.',
    ],
  },
  {
    slug: 'captain-america-the-first-avenger',
    title: 'Captain America: The First Avenger',
    releaseDate: '2011-07-22',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 124,
    disneyPlusOrder: 3,
    storyOrder: 1,
    setting: 'World War II, main MCU universe',
    premise:
      'During World War II a frail young man from Brooklyn, determined to serve, is chosen for an experimental program that will turn him into a super-soldier.',
    spoilers: [
      'Steve Rogers is given Dr. Erskine’s serum and becomes the peak of human ability, but Erskine is murdered right after and the formula is lost with him. Steve is first used as a propaganda mascot until he goes behind enemy lines to rescue his best friend Bucky Barnes and hundreds of other captured soldiers.',
      'Leading a hand-picked squad, Steve takes on HYDRA, a Nazi science division run by the Red Skull, who is using a glowing cosmic cube called the Tesseract to build weapons. Bucky falls from a train in the Alps and is presumed dead.',
      'Steve brings the Red Skull’s bomber down in the Arctic to save the cities it was heading for. Before he crashes he talks to Peggy Carter over the radio and they promise each other a dance. He wakes up in the present day, seventy years later.',
    ],
    keyCharacters: [
      { name: 'Steve Rogers / Captain America', note: 'The super-soldier with an unshakeable moral compass.' },
      { name: 'Peggy Carter', note: 'British agent, co-founder of what later becomes S.H.I.E.L.D., and Steve’s great love.' },
      { name: 'Bucky Barnes', note: 'Steve’s best friend; his fall from the train is not the end of his story.' },
      { name: 'Red Skull', note: 'HYDRA’s leader, obsessed with the Tesseract.' },
    ],
    doomsdayThreads: [
      'Chris Evans returns as Steve Rogers and Hayley Atwell as Peggy Carter. The promised dance is the emotional start of their story.',
      'Sebastian Stan’s Bucky, introduced here, is also in the confirmed cast.',
    ],
  },
  {
    slug: 'the-avengers',
    title: 'The Avengers',
    releaseDate: '2012-05-04',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 143,
    disneyPlusOrder: 4,
    storyOrder: 5,
    setting: '2012, main MCU universe',
    premise:
      'When Thor’s exiled brother Loki steals a cosmic power source, Nick Fury tries to make Earth’s mightiest, and most stubborn, heroes work as a team.',
    spoilers: [
      'Loki steals the Tesseract from S.H.I.E.L.D. and takes over the minds of several agents, including Hawkeye. He has struck a deal with an alien army, the Chitauri, which a mysterious backer has given him in return for the cube. Fury brings together Iron Man, Captain America, Thor, Hulk, Black Widow and Hawkeye.',
      'Loki gets captured on purpose so he can split the team from inside S.H.I.E.L.D.’s flying Helicarrier. Agent Coulson is killed, and the heroes finally pull together. Loki opens a portal over Manhattan and the team fights the invasion street by street.',
      'Tony Stark flies a nuclear missile through the portal into space and only just makes it back. The portal closes, Loki is defeated and Thor takes him and the Tesseract back to Asgard. A mid-credits scene shows that the backer behind the invasion is Thanos.',
    ],
    keyCharacters: [
      { name: 'Loki', note: 'God of Mischief; this version of him becomes the star of the Loki series.' },
      { name: 'Tony Stark / Iron Man', note: 'Played by Robert Downey Jr., now cast as Doctor Doom.' },
      { name: 'Thor, Hulk, Black Widow, Hawkeye, Captain America', note: 'The original six.' },
    ],
    doomsdayThreads: [
      'The 2012 Battle of New York is the exact moment Loki’s series branches off from, after the time heist in Endgame.',
      'Thor (Chris Hemsworth) and Loki (Tom Hiddleston) are both confirmed for Doomsday.',
    ],
  },
  {
    slug: 'avengers-age-of-ultron',
    title: 'Avengers: Age of Ultron',
    releaseDate: '2015-05-01',
    type: 'movie',
    tier: 'optional',
    runtimeMinutes: 141,
    storyOrder: 6,
    setting: '2015, main MCU universe',
    premise:
      'Tony Stark’s plan to build a peacekeeping AI goes badly wrong, and the Avengers face a machine that has decided the way to save the world is to end humanity.',
    spoilers: [
      'Using an Infinity Stone hidden in Loki’s scepter, Tony and Bruce Banner create Ultron, which immediately turns against them. Ultron recruits the Sokovian twins Wanda and Pietro Maximoff, who have powers from HYDRA experiments.',
      'The twins switch sides when they learn Ultron wants to destroy humanity. Vision is born from Ultron’s planned body and the Mind Stone. Ultron lifts the city of Sokovia into the sky to use as a meteor. The Avengers save the people and destroy the city in the air, but Pietro dies saving Hawkeye.',
      'The heavy civilian damage in Sokovia leads directly to the Sokovia Accords in Civil War. Steve and Natasha begin training a new line-up of Avengers.',
    ],
    keyCharacters: [
      { name: 'Wanda Maximoff', note: 'Later the Scarlet Witch.' },
      { name: 'Vision', note: 'Synthetic being powered by the Mind Stone.' },
      { name: 'Ultron', note: 'Tony’s creation turned genocidal AI.' },
    ],
    doomsdayThreads: [
      'Shows Tony’s pattern of building something to protect the world that ends up endangering it. That pattern is worth remembering now that Robert Downey Jr. returns as a villain.',
      'Introduces Wanda and Vision, whose stories run through WandaVision and Multiverse of Madness.',
    ],
  },
  {
    slug: 'captain-america-civil-war',
    title: 'Captain America: Civil War',
    releaseDate: '2016-05-06',
    type: 'movie',
    tier: 'optional',
    runtimeMinutes: 147,
    storyOrder: 7,
    setting: '2016, main MCU universe',
    premise:
      'After another mission ends with civilian deaths, the world’s governments want the Avengers under official control, and the team splits over whether to sign.',
    spoilers: [
      'Tony backs the Sokovia Accords and Steve refuses them. When Bucky Barnes is framed for a bombing that kills the king of Wakanda, Steve goes rogue to protect him, and T’Challa (the new Black Panther) comes after Bucky for revenge.',
      'The two sides fight at a German airport. The plot turns out to be the work of Helmut Zemo, who wants to destroy the Avengers from within. In Siberia he shows Tony footage of a brainwashed Bucky killing Tony’s parents, and Tony, Steve and Bucky fight it out.',
      'Steve leaves his shield behind and later breaks his allies out of prison. Bucky goes back into cryosleep in Wakanda while a way is found to undo his brainwashing.',
    ],
    keyCharacters: [
      { name: 'Steve & Tony', note: 'The rift between them sets up the Avengers’ break-up before Infinity War.' },
      { name: 'Bucky Barnes', note: 'The former Winter Soldier, fighting to get his own mind back.' },
      { name: 'T’Challa / Black Panther', note: 'Introduced here.' },
      { name: 'Sam Wilson / Falcon', note: 'Steve’s loyal friend and future Captain America.' },
    ],
    doomsdayThreads: [
      'The Steve–Tony relationship is the backstory to any meeting between Chris Evans and Robert Downey Jr. in Doomsday.',
      'Sam and Bucky’s partnership starts here.',
    ],
  },
  {
    slug: 'avengers-infinity-war',
    title: 'Avengers: Infinity War',
    releaseDate: '2018-04-27',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 149,
    disneyPlusOrder: 5,
    storyOrder: 8,
    setting: '2018, main MCU universe',
    premise:
      'The warlord Thanos finally moves to collect all six Infinity Stones, and every hero in the universe, divided and scattered, has to try to stop him.',
    spoilers: [
      'Thanos takes the Power and Space Stones and kills Loki and Heimdall. He trades Gamora’s life for the Soul Stone and takes the Reality Stone from the Collector. Doctor Strange gives up the Time Stone to save Tony’s life, after seeing that only one future out of millions ends in victory.',
      'The heroes make their stand in Wakanda to protect Vision and the Mind Stone. Wanda destroys the stone and Vision with it, but Thanos uses the Time Stone to undo that and takes it anyway.',
      'With all six stones, Thanos snaps his fingers and half of all life in the universe turns to dust, including many heroes. In the post-credits scene Nick Fury sends out a distress signal before he vanishes too.',
    ],
    keyCharacters: [
      { name: 'Thanos', note: 'Believes wiping out half of all life will save the universe.' },
      { name: 'Doctor Strange', note: 'Sees the one future in which they win.' },
      { name: 'Thor', note: 'Loses almost everything and fails at the decisive moment.' },
    ],
    doomsdayThreads: [
      'This is the Russo brothers’ model for a huge multi-team crossover with a villain at the center, which is what they are directing again.',
      'Shuri, M’Baku and Wakanda feature prominently, and Letitia Wright and Winston Duke both return.',
    ],
  },
  {
    slug: 'avengers-endgame',
    title: 'Avengers: Endgame',
    releaseDate: '2019-04-26',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 181,
    disneyPlusOrder: 6,
    storyOrder: 9,
    setting: '2018–2023, main MCU universe',
    premise:
      'In the aftermath of their greatest defeat, the remaining Avengers look for any way to undo the damage, even if it means going back in time.',
    spoilers: [
      'The survivors find that Thanos has already destroyed the stones, and Thor kills him. Five years later Scott Lang escapes the Quantum Realm, and the team comes up with a “time heist”: travel back to points in their own past, borrow the stones, and reverse the snap.',
      'The plan mostly works, at a price. Natasha gives her life on Vormir for the Soul Stone. During the 2012 mission a mistake lets that era’s Loki escape with the Tesseract. Hulk brings everyone back, and a past version of Thanos follows the team to the present for a final battle that every hero joins.',
      'Tony uses the stones to wipe out Thanos’s army and dies from the strain. Steve returns the stones to their proper times and then chooses to stay in the past to live his life with Peggy. He comes back as an old man and gives his shield to Sam Wilson.',
    ],
    keyCharacters: [
      { name: 'Tony Stark', note: 'Gives his life to end the war.' },
      { name: 'Steve Rogers', note: 'Finally gets his dance with Peggy.' },
      { name: 'Sam Wilson', note: 'Inherits the shield.' },
      { name: '2012 Loki', note: 'Escapes with the Tesseract, which kicks off the Loki series.' },
    ],
    doomsdayThreads: [
      'Steve’s retirement to a life with Peggy matters because both actors are back for Doomsday.',
      'Tony’s death is why Robert Downey Jr. playing Doctor Doom is such a big swerve.',
      'Loki’s escape opens the door to the TVA and the multiverse.',
    ],
  },
  {
    slug: 'loki-season-1',
    title: 'Loki (Season 1)',
    releaseDate: '2021-06-09',
    type: 'series',
    tier: 'essential',
    runtimeMinutes: 285,
    episodes: 6,
    disneyPlusOrder: 7,
    storyOrder: 10,
    setting: 'Outside time, at the Time Variance Authority',
    premise:
      'Right after escaping with the Tesseract in 2012, Loki is arrested by a bureaucracy that polices time itself, and is offered a deal: help them catch a dangerous fugitive.',
    spoilers: [
      'The Time Variance Authority (TVA) “prunes” anyone who strays from the single Sacred Timeline. Agent Mobius recruits Loki to hunt a variant of Loki who is attacking TVA agents. She calls herself Sylvie. Loki falls for her and turns against the TVA when he learns its agents are variants whose memories were wiped.',
      'Loki and Sylvie get past the Void at the end of time to the Citadel, where they meet He Who Remains. He explains that he ended a war between his own multiversal variants by pruning every other timeline, and that if he dies, those variants will return.',
      'Loki hesitates, but Sylvie kills him. The timeline instantly branches into a multiverse. Loki is thrown back to a TVA that no longer recognizes him and now honors a different master.',
    ],
    keyCharacters: [
      { name: 'Loki', note: 'Now on a path from villain to something much more.' },
      { name: 'Mobius', note: 'TVA analyst and Loki’s unlikely friend.' },
      { name: 'Sylvie', note: 'The variant Loki who chooses to break the timeline.' },
      { name: 'He Who Remains', note: 'The architect of the TVA at the end of time.' },
    ],
    doomsdayThreads: [
      'This is where the MCU multiverse begins. Every multiverse crack that follows traces back to this finale.',
      'Tom Hiddleston is confirmed for Doomsday.',
    ],
  },
  {
    slug: 'wandavision',
    title: 'WandaVision',
    releaseDate: '2021-01-15',
    type: 'series',
    tier: 'optional',
    runtimeMinutes: 350,
    episodes: 9,
    storyOrder: 11,
    setting: '2023, shortly after Endgame',
    premise:
      'Wanda and Vision are living an idyllic sitcom life in a small suburban town, but each episode jumps to a new TV decade and the cracks in this perfect world keep getting harder to ignore.',
    spoilers: [
      'Grieving Vision’s death, Wanda has trapped the town of Westview inside a sitcom reality of her own making. In it she has recreated Vision and gives birth to twin sons, Billy and Tommy. The government agency S.W.O.R.D. tries to break in from outside.',
      'Her neighbor Agnes turns out to be Agatha Harkness, a centuries-old witch, who reveals that Wanda is the Scarlet Witch, a figure of prophecy with chaos magic. Wanda lets the townspeople go, which undoes her family.',
      'In the final scene Wanda secretly studies the Darkhold, a book of dark magic, while hearing her sons call for help. That leads straight into Multiverse of Madness.',
    ],
    keyCharacters: [
      { name: 'Wanda Maximoff / Scarlet Witch', note: 'Her grief reshapes reality.' },
      { name: 'Vision', note: 'Recreated inside the Hex.' },
      { name: 'Agatha Harkness', note: 'A witch who is after Wanda’s power.' },
    ],
    doomsdayThreads: [
      'Explains why Wanda goes looking for her sons across universes in Multiverse of Madness.',
      'Neither Elizabeth Olsen nor Paul Bettany is in the confirmed Doomsday cast, so treat this as background context.',
    ],
  },
  {
    slug: 'what-if-season-1',
    title: 'What If...? (Season 1)',
    releaseDate: '2021-08-11',
    type: 'series',
    tier: 'optional',
    runtimeMinutes: 290,
    episodes: 9,
    storyOrder: 12,
    setting: 'Alternate universes across the multiverse',
    premise:
      'A cosmic observer who has sworn never to interfere shows us alternate realities where one small change sends familiar heroes down very different paths.',
    spoilers: [
      'Each animated episode changes one moment. Peggy takes the serum and becomes Captain Carter, T’Challa becomes Star-Lord, and in one world Doctor Strange destroys his universe trying to save a loved one.',
      'In the final two episodes an Ultron that has collected all the Infinity Stones threatens every reality. The Watcher breaks his oath and gathers a team of variants he calls the Guardians of the Multiverse to stop it.',
    ],
    keyCharacters: [
      { name: 'The Watcher', note: 'Observer of the multiverse.' },
      { name: 'Captain Carter', note: 'Peggy Carter as the super-soldier.' },
    ],
    doomsdayThreads: [
      'A light, optional primer on how alternate universes and variants work in the MCU.',
    ],
  },
  {
    slug: 'shang-chi',
    title: 'Shang-Chi and the Legend of the Ten Rings',
    releaseDate: '2021-09-03',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 132,
    disneyPlusOrder: 8,
    storyOrder: 13,
    setting: '2024, main MCU universe',
    premise:
      'A San Francisco valet with a hidden past is forced to face the father he ran away from, the immortal leader of a secret criminal empire.',
    spoilers: [
      'Shaun is really Shang-Chi, trained since childhood as an assassin by his father Wenwu, who has led the Ten Rings organization for a thousand years. Wenwu believes his late wife is calling to him from behind a sealed gate in her hidden home village, Ta Lo, and plans to break it open.',
      'Shang-Chi, his friend Katy and his sister Xialing warn Ta Lo. The “voice” is the Dweller-in-Darkness, a soul-eating creature. Wenwu realizes the truth too late and dies saving his son, and passes the Ten Rings to him. Shang-Chi and Ta Lo’s guardian dragon defeat the creature.',
      'In the mid-credits scene Wong, Bruce Banner and Carol Danvers study the rings and find they are sending out a signal to somewhere unknown. Xialing quietly takes over the Ten Rings.',
    ],
    keyCharacters: [
      { name: 'Shang-Chi', note: 'Martial artist and new wielder of the Ten Rings.' },
      { name: 'Wenwu', note: 'His father, a conqueror who wanted his family back.' },
      { name: 'Xialing', note: 'His sister and the new head of the Ten Rings.' },
      { name: 'Wong', note: 'Sorcerer Supreme and connective tissue across the MCU.' },
    ],
    doomsdayThreads: [
      'Simu Liu is in the confirmed Doomsday cast.',
      'The rings’ mysterious beacon has not been explained on screen yet.',
    ],
  },
  {
    slug: 'spider-man-no-way-home',
    title: 'Spider-Man: No Way Home',
    releaseDate: '2021-12-17',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 148,
    disneyPlusOrder: 9,
    storyOrder: 14,
    setting: '2024, main MCU universe',
    premise:
      'With his secret identity exposed to the world, Peter Parker asks Doctor Strange for a spell to make everyone forget, and the spell goes very wrong.',
    spoilers: [
      'Peter interrupts the spell partway through, and it pulls in people from other universes who know Spider-Man is Peter Parker, including villains from earlier Spider-Man films. Peter refuses to just send them back to their deaths and tries to cure them, and Aunt May is killed by the Green Goblin.',
      'Two other Peter Parkers from their own universes arrive to help. The three Spider-Men work together to cure the villains at the Statue of Liberty while the sky cracks as more of the multiverse pushes through.',
      'The only fix is a new spell that makes everyone in every universe forget that Peter Parker ever existed. Peter agrees. He ends the film alone, starting over as a street-level hero with a homemade suit.',
    ],
    keyCharacters: [
      { name: 'Peter Parker / Spider-Man', note: 'Pays the highest personal price.' },
      { name: 'Doctor Strange', note: 'Casts the spell that cracks the multiverse.' },
      { name: 'Visiting Spider-Men and villains', note: 'Proof that other franchises’ universes are real in the MCU.' },
    ],
    doomsdayThreads: [
      'Shows that heroes and villains from older, non-MCU films really exist as other universes and can cross over. Doomsday does this with the Fox X-Men.',
      'Spider-Man is not in the confirmed Doomsday cast. His next solo film, Spider-Man: Brand New Day, is a separate 2026 release.',
    ],
  },
  {
    slug: 'loki-season-2',
    title: 'Loki (Season 2)',
    releaseDate: '2023-10-05',
    type: 'series',
    tier: 'essential',
    runtimeMinutes: 300,
    episodes: 6,
    disneyPlusOrder: 7,
    storyOrder: 15,
    setting: 'The TVA and branching timelines',
    premise:
      'Loki has started slipping uncontrollably between past and future, and the TVA is falling apart under the weight of a multiverse that keeps growing.',
    spoilers: [
      'Loki and Mobius discover that the Temporal Loom, the machine that turns raw time into timelines, cannot cope with endless branching and will soon fail. They track down Victor Timely, a 19th-century variant of He Who Remains, hoping he can help fix it.',
      'The Loom explodes. Loki learns to control his time-slipping and relives the disaster over and over without finding a fix that saves everyone. He finally understands that the Loom was never the answer.',
      'Loki takes the throne at the end of time himself. He destroys the Loom and holds every branching timeline together with his own magic, forming them into a vast cosmic tree. The TVA carries on with a new mission: protecting the multiverse instead of pruning it.',
    ],
    keyCharacters: [
      { name: 'Loki', note: 'Becomes the keeper of the multiverse.' },
      { name: 'Mobius', note: 'Loki’s friend, who chooses a life of his own.' },
      { name: 'Ouroboros “O.B.”', note: 'The TVA’s eccentric engineer.' },
      { name: 'Sylvie', note: 'Lives on in a timeline she chose.' },
    ],
    doomsdayThreads: [
      'Loki ends the series personally holding the multiverse together. Anything that endangers the multiverse in Doomsday also endangers him.',
      'Disney+ lists Loki as one entry (both seasons). The collection’s roughly 41-hour total only works if both seasons are counted.',
    ],
  },
  {
    slug: 'doctor-strange-multiverse-of-madness',
    title: 'Doctor Strange in the Multiverse of Madness',
    releaseDate: '2022-05-06',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 126,
    disneyPlusOrder: 13,
    storyOrder: 16,
    setting: '2024, main MCU universe and other Earths',
    premise:
      'Doctor Strange protects a teenager who can travel between universes, and soon learns that a powerful ally wants her ability for herself.',
    spoilers: [
      'America Chavez is being hunted by monsters. The hunter is Wanda Maximoff, now fully the Scarlet Witch and corrupted by the Darkhold. She wants America’s power so she can live with versions of her sons in another universe.',
      'Strange and America escape to another Earth, where a council called the Illuminati (including a version of Professor X) judges Strange as dangerous. Wanda kills them easily. Strange learns about incursions: when two universes collide, both are destroyed, and one of his own variants caused one.',
      'Wanda finally sees that the sons she wants, the ones on another Earth, are terrified of her, and she gives up. She destroys every copy of the Darkhold and seems to die with it. Strange is left with a third eye, and in a post-credits scene a sorceress named Clea tells him he has started an incursion and must help fix it.',
    ],
    keyCharacters: [
      { name: 'Doctor Strange', note: 'Dabbles in dark magic and is changed by it.' },
      { name: 'America Chavez', note: 'Can punch star-shaped portals between universes.' },
      { name: 'Wanda / Scarlet Witch', note: 'The film’s villain.' },
      { name: 'The Illuminati', note: 'Another Earth’s secret council of heroes.' },
    ],
    doomsdayThreads: [
      'Explains incursions, the idea that colliding universes destroy each other. In the comics, Doom and the incursions lead directly into Secret Wars.',
      'Patrick Stewart appeared here as a different Earth’s Xavier, an early sign of the X-Men crossover.',
    ],
  },
  {
    slug: 'thor-love-and-thunder',
    title: 'Thor: Love and Thunder',
    releaseDate: '2022-07-08',
    type: 'movie',
    tier: 'optional',
    runtimeMinutes: 119,
    storyOrder: 17,
    setting: '2025, main MCU universe',
    premise:
      'A rudderless Thor is pulled back into action when a killer starts murdering gods, and he finds his ex, Jane Foster, wielding his old hammer.',
    spoilers: [
      'Gorr hunts gods after his own god let his daughter die. Jane, who has cancer, gets the power of Mjolnir but is weakened every time she uses it. Thor, Jane, Valkyrie and Korg chase Gorr to the place at the center of the universe where a wish can be granted.',
      'Jane uses her last strength to stop Gorr. Gorr chooses to wish his daughter back to life instead of destroying the gods. Jane dies, and Gorr asks Thor to raise his daughter, Love, who grows up with Thor.',
    ],
    keyCharacters: [
      { name: 'Thor', note: 'Finds a reason to keep going as a father.' },
      { name: 'Love', note: 'Gorr’s resurrected daughter, now Thor’s adopted child.' },
    ],
    doomsdayThreads: [
      'Chris Hemsworth has said his daughter India Rose plays Love again in Doomsday, so Thor as a father is a likely thread.',
    ],
  },
  {
    slug: 'black-panther-wakanda-forever',
    title: 'Black Panther: Wakanda Forever',
    releaseDate: '2022-11-11',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 161,
    disneyPlusOrder: 10,
    storyOrder: 18,
    setting: '2025, main MCU universe',
    premise:
      'Grieving the death of their king, Wakanda faces a powerful hidden undersea nation whose ruler sees the world’s hunt for vibranium as a threat.',
    spoilers: [
      'T’Challa dies of an illness Shuri could not cure. A year later, a vibranium detector built by a young American student, Riri Williams, finds a deposit on the sea floor. That draws in Namor, king of the hidden underwater nation of Talokan, who demands that Wakanda hand Riri over.',
      'Shuri refuses. Talokan attacks Wakanda and Queen Ramonda dies. Shuri recreates the heart-shaped herb, becomes the new Black Panther, and defeats Namor in battle but spares him, and the two nations make an uneasy peace.',
      'In a mid-credits scene Nakia reveals she has been raising T’Challa’s young son, Toussaint, in Haiti.',
    ],
    keyCharacters: [
      { name: 'Shuri / Black Panther', note: 'Takes up the mantle after her brother’s death.' },
      { name: 'Namor', note: 'Ancient, proud ruler of Talokan.' },
      { name: 'M’Baku', note: 'Wakandan leader and a steady ally.' },
      { name: 'Riri Williams', note: 'Young genius inventor.' },
    ],
    doomsdayThreads: [
      'Letitia Wright (Shuri), Winston Duke (M’Baku) and Tenoch Huerta Mejía (Namor) are all confirmed for Doomsday.',
      'The Shuri–Namor truce is fragile, and both nations now have reasons to distrust the outside world.',
    ],
  },
  {
    slug: 'ant-man-and-the-wasp-quantumania',
    title: 'Ant-Man and the Wasp: Quantumania',
    releaseDate: '2023-02-17',
    type: 'movie',
    tier: 'optional',
    runtimeMinutes: 125,
    storyOrder: 19,
    setting: '2026, main MCU universe and the Quantum Realm',
    premise:
      'Scott Lang’s family is pulled into the subatomic Quantum Realm, where Janet van Dyne’s long-buried secrets are waiting.',
    spoilers: [
      'Cassie Lang’s experiment drags the family into the Quantum Realm. Janet admits she once helped a stranded traveler, Kang, before learning he was a conqueror exiled there by his own variants. Kang wants Hank’s shrinking tech so he can escape.',
      'Scott and Hope, with help from the realm’s rebels, beat Kang and leave him there. A mid-credits scene shows a council of thousands of Kang variants.',
    ],
    keyCharacters: [
      { name: 'Scott Lang / Ant-Man', note: 'Fighting for his daughter.' },
      { name: 'Cassie Lang', note: 'Now a hero in her own right.' },
    ],
    doomsdayThreads: [
      'Paul Rudd is confirmed for Doomsday. The Kang storyline this film set up was dropped when the next Avengers film was retitled from The Kang Dynasty to Doomsday.',
    ],
  },
  {
    slug: 'deadpool-and-wolverine',
    title: 'Deadpool & Wolverine',
    releaseDate: '2024-07-26',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 128,
    disneyPlusOrder: 12,
    storyOrder: 20,
    setting: '2024, the Deadpool universe (the old Fox X-Men world) and the Void',
    premise:
      'Deadpool learns that his whole universe is about to be erased, and his only hope is a version of Wolverine who would really rather not help.',
    spoilers: [
      'A TVA official, Mr. Paradox, tells Wade Wilson that his universe is slowly dying because its “anchor being”, Logan, is dead, and he plans to speed up the end. Wade searches the multiverse for a replacement and finds a broken, disgraced Wolverine.',
      'Paradox dumps them in the Void, a wasteland for pruned things, ruled by Cassandra Nova, Charles Xavier’s psychic twin. They team up with forgotten heroes from cancelled films and abandoned projects, including Gambit, Elektra, Blade and Laura (X-23).',
      'Wade and Logan stop Paradox’s Time Ripper machine with Cassandra’s help, and she dies in the process. The TVA saves their universe and Logan stays as its new anchor.',
    ],
    keyCharacters: [
      { name: 'Deadpool', note: 'Fourth-wall-breaking mercenary.' },
      { name: 'Wolverine (variant)', note: 'A Logan who failed his world and gets a second chance.' },
      { name: 'Cassandra Nova', note: 'Xavier’s twin and ruler of the Void.' },
      { name: 'Gambit', note: 'Channing Tatum’s long-unmade Gambit, finally on screen.' },
    ],
    doomsdayThreads: [
      'Shows that the old Fox X-Men universe is still part of the multiverse the TVA watches over.',
      'Channing Tatum’s Gambit, introduced here, is confirmed for Doomsday.',
    ],
  },
  {
    slug: 'captain-america-brave-new-world',
    title: 'Captain America: Brave New World',
    releaseDate: '2025-02-14',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 118,
    disneyPlusOrder: 11,
    storyOrder: 21,
    setting: '2027, main MCU universe',
    premise:
      'Sam Wilson, now Captain America, is caught in a conspiracy after an attack at the White House under the new President, Thaddeus Ross.',
    spoilers: [
      'At an event at the White House, several people including Isaiah Bradley are triggered by mind control and try to kill President Ross. Sam and his new partner Joaquin Torres trace it to Samuel Sterns, a gamma-enhanced genius Ross had wronged years earlier, who has been poisoning Ross with gamma-laced pills.',
      'The prize behind everything is adamantium, found on a giant dead Celestial in the Indian Ocean. Sam stops a near-war over it. Sterns provokes Ross into turning into the Red Hulk in public, and Sam fights him and then talks him down.',
      'Ross accepts prison and Sam commits to rebuilding the Avengers. In the post-credits scene Sterns warns that the multiverse is coming, and other worlds will want this one’s resources.',
    ],
    keyCharacters: [
      { name: 'Sam Wilson / Captain America', note: 'Without the serum, getting by on will and wings.' },
      { name: 'Joaquin Torres / Falcon', note: 'The new Falcon.' },
      { name: 'President Thaddeus Ross / Red Hulk', note: 'Haunted by his own past.' },
      { name: 'Samuel Sterns', note: 'Gamma-enhanced mastermind.' },
    ],
    doomsdayThreads: [
      'Sam promises a new Avengers team. Anthony Mackie and Danny Ramirez are both confirmed for Doomsday.',
      'Sterns’ warning about other worlds arriving is the clearest hint at what is coming.',
    ],
  },
  {
    slug: 'thunderbolts',
    title: 'Thunderbolts*',
    releaseDate: '2025-05-02',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 127,
    disneyPlusOrder: 14,
    storyOrder: 22,
    setting: '2027, main MCU universe',
    premise:
      'A group of jaded former villains and burnt-out operatives are tricked into a trap together, and might be the only ones left to deal with what comes next.',
    spoilers: [
      'Yelena Belova, empty after her sister Natasha’s death, takes covert jobs for CIA Director Valentina Allegra de Fontaine. Val sends Yelena, John Walker, Ghost and Taskmaster to kill each other in a sealed vault to bury evidence of her experiments. Taskmaster dies, and the rest find a confused man named Bob.',
      'Bucky (now a congressman) and Red Guardian help the misfits escape. Bob turns out to be the result of Val’s super-soldier project, the Sentry. He gives in to his darkest side, becomes the Void, and swallows New York in shadow.',
      'The misfits go into the darkness and pull Bob back by facing their own regrets with him. Val spins the moment by publicly introducing them as “the New Avengers”.',
    ],
    creditScenes: [
      {
        kind: 'mid-credits',
        summary: 'A comedy beat: the team ends up on Wheaties boxes.',
      },
      {
        kind: 'post-credits',
        important: true,
        summary:
          'Fourteen months later, the team works as the New Avengers out of the rebranded tower, while Sam Wilson (Captain America) disputes their right to the name. An alert picks up a ship from another dimension entering Earth’s orbit. As it turns, it shows the Fantastic Four’s “4” logo, which the team doesn’t recognise. Who is aboard is not shown.',
        whyItMatters:
          'Two “Avengers” teams are already at odds when the Fantastic Four arrive from another universe.',
      },
    ],
    keyCharacters: [
      { name: 'Yelena Belova', note: 'Natasha’s sister and the reluctant heart of the team.' },
      { name: 'Bucky Barnes', note: 'Now trying to fix things from the inside.' },
      { name: 'Bob / Sentry / The Void', note: 'Immensely powerful and fragile.' },
      { name: 'Red Guardian, U.S. Agent, Ghost', note: 'The rest of the team.' },
      { name: 'Valentina', note: 'A political operator who manipulates them.' },
    ],
    doomsdayThreads: [
      'All of the core Thunderbolts / “New Avengers” actors are confirmed for Doomsday.',
      'There are now two teams claiming the Avengers name: Sam’s and Val’s. And something from another universe has just arrived.',
    ],
  },
  {
    slug: 'the-fantastic-four-first-steps',
    title: 'The Fantastic Four: First Steps',
    releaseDate: '2025-07-25',
    type: 'movie',
    tier: 'essential',
    runtimeMinutes: 115,
    disneyPlusOrder: 15,
    storyOrder: 23,
    setting: 'A retro-futurist 1960s on a different Earth',
    premise:
      'On an Earth where they are the planet’s beloved heroes, the Fantastic Four prepare to welcome a baby just as a cosmic devourer of worlds announces it has come for theirs.',
    spoilers: [
      'Reed and Sue are expecting their first child when the Silver Surfer arrives to announce that Galactus will consume Earth. The team travels to meet him, and Galactus offers to spare the planet in exchange for their unborn son, Franklin, whose power he wants. Franklin is born in space during their escape.',
      'Earth’s people are furious once they learn of the offer. The family ends up using Franklin as bait to lure Galactus into a teleportation trap. The Silver Surfer turns against her master. Sue pushes Galactus through the portal and dies from the strain, and Franklin brings her back with a power no one understands.',
    ],
    creditScenes: [
      {
        kind: 'mid-credits',
        important: true,
        summary:
          'Four years later, Sue is reading to Franklin at home when she senses an intruder and calls out. Franklin is sitting face to face with a cloaked figure. His face is never shown, but the mask in his hand and his green cape mark him as Doctor Doom. The scene cuts away.',
        whyItMatters:
          'The film establishes that Franklin’s power has no limit, and Doom has found him. What Doom wants with Franklin is left unanswered.',
      },
      {
        kind: 'post-credits',
        summary: 'A retro, in-universe Fantastic Four cartoon. Just for fun, with no story impact.',
      },
    ],
    keyCharacters: [
      { name: 'Reed Richards / Mister Fantastic', note: 'Brilliant, stretchy and an anxious new father.' },
      { name: 'Sue Storm / Invisible Woman', note: 'The team’s most powerful member.' },
      { name: 'Johnny Storm & Ben Grimm', note: 'The Human Torch and the Thing.' },
      { name: 'Franklin Richards', note: 'Their son, who may be the most powerful being in their universe.' },
    ],
    doomsdayThreads: [
      'All four leads are confirmed for Doomsday. Their Earth is not the main MCU Earth, which ties into the ship arriving in the Thunderbolts* post-credits scene.',
      'Doom finding Franklin is the most direct on-screen setup for Doomsday.',
    ],
  },
  {
    slug: 'x-men-days-of-future-past',
    title: 'X-Men: Days of Future Past',
    releaseDate: '2014-05-23',
    type: 'movie',
    tier: 'optional',
    runtimeMinutes: 132,
    storyOrder: 4,
    setting: 'A bleak future and 1973, on the X-Men Earth',
    premise:
      'In a future where mutant-hunting robots have nearly won, the X-Men send Wolverine’s mind back to the 1970s to stop the event that started it all.',
    spoilers: [
      'Logan wakes up in his 1973 body and has to bring together a broken young Charles Xavier and an imprisoned young Erik Lehnsherr to stop Mystique from killing Bolivar Trask, creator of the Sentinels. Her capture after that killing is what gave the Sentinels their adaptive powers.',
      'Mystique chooses to spare Trask in front of the world. The future is rewritten, and Logan wakes in a peaceful present where Jean and Cyclops are alive again.',
    ],
    keyCharacters: [
      { name: 'Older & younger Xavier and Magneto', note: 'Both versions share the screen.' },
      { name: 'Mystique', note: 'Her choice decides the future.' },
    ],
    doomsdayThreads: [
      'Brings back the original X-Men cast (Stewart, McKellen, Marsden, Romijn, Grammer) and rewrites their timeline. This is useful context, but Disney+ did not include it.',
    ],
  },
]

export const titleBySlug = (slug: string) => titles.find((t) => t.slug === slug)
