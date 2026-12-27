'use client';

import '@/lib/testMode';
import dynamic from 'next/dynamic';
import { Fragment, useEffect, useRef, useState } from 'react';
import { VaultProvider, useVault } from '@/lib/vault/open';
import NoteReader from '@/components/NoteReader';
import Bookshelf from '@/components/Bookshelf';
import TitleMenu from '@/components/TitleMenu';
import InteriorEditor from '@/components/InteriorEditor';
import ExteriorEditor from '@/components/ExteriorEditor';
import FastTravel from '@/components/FastTravel';
import VisitHud from '@/components/VisitHud';
import VisitorsPanel from '@/components/VisitorsPanel';
import TeleportOverlay from '@/components/TeleportOverlay';
import JoinScreen from '@/components/JoinScreen';
import ChatPanel from '@/components/ChatPanel';
import PlayerTags from '@/components/PlayerTags';
import SceneLabels from '@/components/SceneLabels';
import Minimap from '@/components/Minimap';
import Tutorial from '@/components/Tutorial';
import TownEditor from '@/components/TownEditor';
import NpcDialogue from '@/components/NpcDialogue';
import PlotTooltip from '@/components/PlotTooltip';
import CoinPurse from '@/components/CoinPurse';
import AchievementTracker from '@/components/AchievementTracker';
import AchievementToast from '@/components/AchievementToast';
import AchievementsPanel from '@/components/AchievementsPanel';
import Wardrobe from '@/components/Wardrobe';
import StudyDesk from '@/components/StudyDesk';
import Computer from '@/components/Computer';
import Arcade from '@/components/Arcade';
import ExamBoard from '@/components/ExamBoard';
import QuizBattle from '@/components/QuizBattle';
import ChoiceMenu from '@/components/ChoiceMenu';
import BiomePicker from '@/components/BiomePicker';
import MissingArtBanner from '@/components/MissingArtBanner';
import Settings from '@/components/Settings';
import SoundPlayer from '@/components/SoundPlayer';
import Meditate from '@/components/Meditate';
import RestHud from '@/components/RestHud';
import NowPlaying from '@/components/NowPlaying';
import NotebookMode from '@/components/NotebookMode';
import PictureViewer from '@/components/PictureViewer';
import { BIOME_GROUND } from '@/lib/biome';
import { bus } from '@/game/bus';
import { readInvite, type Invite } from '@/lib/multiplayer/guest';
import { enterTown, enterTunnel, onTownChange } from '@/lib/multiplayer/travel';
import type { NoteRef } from '@/lib/types';

// Behind the game until its first picture, from before anything else has loaded: the ground of
// the player's town, or the dark of the tunnel when they're on their way to a world.
const BACKDROP = `(function(){var c=${JSON.stringify(BIOME_GROUND)},b;try{b=localStorage.getItem('notekeep-town:biome')}catch(e){}document.currentScript.parentElement.style.backgroundColor=/world=|tp=1/.test(location.hash)?'#171329':c[b]||c.forest})()`;

const PhaserCanvas = dynamic(() => import('@/components/PhaserCanvas'), { ssr: false });

function Game() {
  const { vault, setVault } = useVault();
  const [openNote, setOpenNote] = useState<NoteRef | null>(null);
  const [invite, setInvite] = useState<Invite | null>(null);

  const [visitors, setVisitors] = useState(false);
  const arrived = useRef(false);
  // Why the world travelled to couldn't be opened, said on the title screen.
  const [arrivalError, setArrivalError] = useState<string | null>(null);

  // Changing towns without a reload: everything drawn over the game starts again for the new one.
  const [town, setTown] = useState(0);
  useEffect(() => {
    onTownChange((next) => {
      setOpenNote(null);
      setVisitors(false);
      setVault(next);
      if (!next) {
        setInvite(null);
        setArrivalError(null);
      }
      setTown((n) => n + 1);
    });
    return () => onTownChange(null);
  }, [setVault]);

  // Travelling here from another world: the tunnel stays up until this one is on screen.
  useEffect(() => {
    const found = readInvite();
    if (found?.town) {
      if (arrived.current) return;
      arrived.current = true;
      void enterTown(found.code, setVault, { restart: found.restart, sealed: true }).catch((err) => setArrivalError(err instanceof Error ? err.message : null));
      return;
    }
    if (found?.arriving) void enterTunnel('Finding the world...', true);
    setInvite(found);
  }, []);

  // An invite or a world's link opened in a tab with the game already in it only changes the part after the
  // #, which on its own loads nothing.
  useEffect(() => {
    const onHash = () => {
      if (/[#&](join|world)=/.test(window.location.hash)) window.location.reload();
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onOpenNote = ({ note }: { note: NoteRef }) => setOpenNote(note);
    const onCloseNote = () => setOpenNote(null);

    bus.on('open-note', onOpenNote);
    bus.on('close-note', onCloseNote);

    return () => {
      bus.off('open-note', onOpenNote);
      bus.off('close-note', onCloseNote);
    };
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: BACKDROP }} />
      <PhaserCanvas />

      <Fragment key={town}>
      {!vault && !invite && <TitleMenu onVault={setVault} notice={arrivalError} />}
      {!vault && invite && <JoinScreen invite={invite} onVault={setVault} onBack={() => setInvite(null)} />}

      <Bookshelf />
      <NoteReader note={openNote} />
      <InteriorEditor />
      <ExteriorEditor />
      <SceneLabels />
      <FastTravel />
      <Minimap />
      <PlayerTags />
      <ChatPanel />
      <VisitHud onVisitors={() => setVisitors(true)} />
      <AchievementTracker />
      <CoinPurse />
      <AchievementToast />
      <AchievementsPanel />
      <Wardrobe />
      <StudyDesk />
      <Computer />
      <Arcade />
      <ExamBoard />
      <QuizBattle />
      <ChoiceMenu />
      <BiomePicker />
      <Settings onVisitors={() => setVisitors(true)} />
      <NowPlaying />
      <SoundPlayer />
      <Meditate />
      <RestHud />
      <TownEditor />
      <MissingArtBanner />
      <Tutorial />

      <NpcDialogue />
      <PlotTooltip />
      <NotebookMode />
      <PictureViewer />
      {visitors && <VisitorsPanel onClose={() => setVisitors(false)} />}
      </Fragment>
      <TeleportOverlay />
    </div>
  );
}

export default function Home() {
  return (
    <VaultProvider>
      <Game />
    </VaultProvider>
  );
}
