// Each pair: [majority word, odd-one-out word] - close enough to overlap in conversation
const ODDONEOUT_DATA = {
  easy: [
    ["beach","desert"],["coffee","tea"],["cat","dog"],["summer","winter"],["pizza","burger"],
    ["mountain","hill"],["book","magazine"],["car","motorcycle"],["rain","snow"],["morning","evening"],
    ["apple","orange"],["river","lake"],["school","college"],["bicycle","scooter"],["breakfast","brunch"],
    ["football","basketball"],["city","town"],["train","bus"],["guitar","violin"],["moon","sun"]
  ],
  medium: [
    ["birthday party","wedding"],["job interview","first date"],["camping trip","road trip"],
    ["library","museum"],["hospital","clinic"],["chess","checkers"],["novel","short story"],
    ["marathon","sprint"],["email","text message"],["podcast","radio show"],
    ["theater play","movie"],["startup","small business"],["gym","yoga studio"],
    ["photography","painting"],["negotiation","argument"],["vacation","staycation"],
    ["mentor","teacher"],["recipe","meal plan"],["interview","interrogation"],["forest","jungle"]
  ],
  hard: [
    ["cult","fan club"],["conspiracy theory","urban legend"],["blackmail","bribery"],
    ["exile","deportation"],["coup","revolution"],["propaganda","advertising"],
    ["surveillance","observation"],["ultimatum","threat"],["diplomacy","negotiation"],
    ["heresy","dissent"],["monopoly","cartel"],["espionage","reconnaissance"],
    ["censorship","moderation"],["insurgency","rebellion"],["embargo","boycott"],
    ["nepotism","favoritism"],["extortion","taxation"],["vigilante","mercenary"],
    ["autocracy","oligarchy"],["sabotage","vandalism"]
  ]
};
