import { useState } from "preact/hooks";
import { Link } from "react-router-dom";
import { usePageTitle } from "../utils/usePageTitle.js";
import { useSelectedVolume } from "../utils/volumeContext.jsx";
import Modal from "../components/modal.jsx";

const TAROT_MEMBERS = [
  {
    card: "THE FOOL",
    codename: "Mr. Fool",
    identity: "Klein Moretti",
    pathway: "Fool Pathway (Seer)",
    role: "Lord of the Mysteries and founder of the Tarot Club",
    introducedInVolume: 1,
    characterId: "klein_moretti",
    description: "The Tarot Club’s founder convenes its meetings above the gray fog, where members revere him as an ancient deity awakening from slumber.",
  },
  {
    card: "JUSTICE",
    codename: "Miss Justice",
    identity: "Audrey Hall",
    pathway: "Visionary Pathway (Spectator)",
    role: "Financial Benefactor & Group Psychiatrist",
    introducedInVolume: 1,
    characterId: "audrey_hall",
    description: "Noble heiress of the Loen Kingdom. The initial convener along with Alger Wilson, providing immense wealth and intelligence.",
  },
  {
    card: "THE HANGED MAN",
    codename: "Mr. Hanged Man",
    identity: "Alger Wilson",
    pathway: "Tyrant Pathway (Sailor)",
    role: "Occult Senior Advisor & Maritime Commander",
    introducedInVolume: 1,
    characterId: "alger_wilson",
    description: "Captain of the Blue Avenger and Church of Storms insider with extensive maritime occult knowledge.",
  },
  {
    card: "THE SUN",
    codename: "The Sun",
    identity: "Derrick Berg",
    pathway: "Sun Pathway (Bard)",
    role: "Chronicler of the Forsaken Land of the Gods",
    introducedInVolume: 1,
    characterId: "derrick_berg",
    description: "Youth from the City of Silver in the Forsaken Land. Provides ancient Second and Third Epoch historical records.",
  },
  {
    card: "THE WORLD",
    codename: "Mr. World",
    identity: "Gehrman Sparrow (Klein's Marionette)",
    pathway: "Fool Pathway (Seer)",
    role: "Chief Executioner & Occult Mercenary",
    introducedInVolume: 2,
    characterId: "klein_moretti",
    description: "The feared crazy adventurer of the Five Seas. Used by Mr. Fool to conduct hazardous physical trades and commissions.",
  },
  {
    card: "THE MAGICIAN",
    codename: "Miss Magician",
    identity: "Fors Wall",
    pathway: "Door Pathway (Apprentice)",
    role: "Astrologer & Backlund Intel Collector",
    introducedInVolume: 2,
    characterId: "fors_wall",
    description: "Best-selling novelist and close friend of Xio Derecha. Relies on the Tarot Club to survive full moon ravings.",
  },
  {
    card: "THE MOON",
    codename: "Mr. Moon",
    identity: "Emlyn White",
    pathway: "Moon Pathway (Apothecary)",
    role: "Sanguine Liaison & Potion Concocter",
    introducedInVolume: 2,
    characterId: "emlyn_white",
    description: "Doll-loving vampire/Sanguine who worships the Earth Mother and trades rare biological concoctions.",
  },
  {
    card: "THE HERMIT",
    codename: "Ma'am Hermit",
    identity: "Cattleya",
    pathway: "Hermit Pathway (Mystery Pryer)",
    role: "Pirate Admiral & High-Sequence Scholar",
    introducedInVolume: 3,
    characterId: "cattleya",
    description: "Admiral of Stars and former disciple of Queen Mystic. Provides Roselle Gustav's secret diary pages.",
  },
  {
    card: "THE STAR",
    codename: "Mr. Star",
    identity: "Leonard Mitchell",
    pathway: "Darkness Pathway (Sleepless)",
    role: "Nighthawk Liaison & High-Level Infiltrator",
    introducedInVolume: 4,
    characterId: "leonard_mitchell",
    description: "Former Tingen Nighthawk with a parasitic Grand Patriarch of the Zoroast Family inside him.",
  },
];

export default function TarotClubPage() {
  const selectedVolume = useSelectedVolume();
  const [activeMember, setActiveMember] = useState(null);

  usePageTitle("The Tarot Club");

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-3 sm:px-6 space-y-12">
        <header>
          <h1 className="text-3xl sm:text-5xl font-black uppercase font-mono tracking-tight">
            The Tarot Club
          </h1>
          <p className="mt-2 max-w-2xl text-base-content/80">
            The Tarot Club meets above the gray fog every Monday at 3 p.m. to trade information,
            share occult knowledge, and exchange Blasphemy Slate pages.
          </p>
        </header>

        {/* //kept locked seats anonymous while making available seats keyboard-accessible */}
        <ul className="max-w-3xl divide-y divide-base-content/20 border-y border-base-content/20">
          {TAROT_MEMBERS.map((member) => (
            <li key={member.card}>
              {selectedVolume >= member.introducedInVolume ? (
                <button
                  type="button"
                  onClick={() => setActiveMember(member)}
                  className="w-full py-4 text-left hover:bg-base-200 focus-visible:bg-base-200 group"
                >
                  <span className="block text-lg font-bold font-mono group-hover:text-primary group-focus-visible:text-primary">
                    {member.card}
                  </span>
                  <span className="block mt-1 text-sm text-base-content/70">{member.identity}</span>
                </button>
              ) : (
                <p className="py-4 text-sm text-base-content/70">
                  This seat unlocks at Volume {member.introducedInVolume}.
                </p>
              )}
            </li>
          ))}
        </ul>

        {/* Member Details Modal */}
        {activeMember && (
          <Modal isOpen={Boolean(activeMember)} onClose={() => setActiveMember(null)} title={activeMember.card}>
            <div className="font-mono space-y-4 text-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between border-b border-base-content/20 pb-2">
                  <span className="text-base-content/60 font-bold">CODENAME:</span>
                  <span className="font-black text-accent uppercase text-sm">{activeMember.codename}</span>
                </div>
                <div className="flex items-center justify-between border-b border-base-content/20 pb-2">
                  <span className="text-base-content/60 font-bold">IDENTITY:</span>
                  <span className="font-bold uppercase text-primary">{activeMember.identity}</span>
                </div>
                <div className="flex items-center justify-between border-b border-base-content/20 pb-2">
                  <span className="text-base-content/60 font-bold">BEYONDER PATHWAY:</span>
                  <span className="font-bold uppercase">{activeMember.pathway}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base-content/60 font-bold">OFFICIAL ROLE:</span>
                  <span className="font-bold uppercase">{activeMember.role}</span>
                </div>
              </div>

              <p className="font-sans text-sm text-base-content/85 leading-relaxed">
                {activeMember.description}
              </p>

              <Link
                to={`/characters/${activeMember.characterId}`}
                className="btn btn-sm btn-primary rounded-none border-2 border-black font-mono font-bold uppercase tracking-wider w-full brutal-shadow-xs brutal-btn mt-4 block text-center"
              >
                View character profile
              </Link>
            </div>
          </Modal>
        )}
      </main>
    </div>
  );
}
