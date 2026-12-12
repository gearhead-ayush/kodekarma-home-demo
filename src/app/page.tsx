import dynamic from 'next/dynamic';
import AiHomeShell from '../components/AiHome/AiHomeShell';
import { aiHomeFontVars } from '../components/AiHome/fonts';
import DemoHeader from '../components/DemoHeader';
import Hero from '../components/AiHome/sections/Hero';
import TokenStream from '../components/AiHome/visuals/TokenStream';
import Shift from '../components/AiHome/sections/Shift';
import ScaleIt from '../components/AiHome/sections/ScaleIt';
import Tracks from '../components/AiHome/sections/Tracks';
import LiveSessions from '../components/AiHome/sections/LiveSessions';
import Proof from '../components/AiHome/sections/Proof';
import Manifesto from '../components/AiHome/sections/Manifesto';
import Faq from '../components/AiHome/sections/Faq';
import AiFooter from '../components/AiHome/sections/AiFooter';

const SkillMap = dynamic(() => import('../components/AiHome/sections/SkillMap'));
const InsideModel = dynamic(() => import('../components/AiHome/sections/InsideModel'));
const DesignProblems = dynamic(() => import('../components/AiHome/sections/DesignProblems'));

/** Homepage-only static preview. Same sections as the real page in learnwithchirag. */
export default function Home() {
  return (
    // `kk-ai` applies the homepage's scoped reset (no link underlines, bare buttons) to the header too.
    <div className={`kk-ai ${aiHomeFontVars}`}>
      <DemoHeader />
      <AiHomeShell fontClassName={aiHomeFontVars} footer={<AiFooter />}>
        <Hero />
        <TokenStream />
        <Shift />
        <ScaleIt />
        <InsideModel />
        <SkillMap />
        <DesignProblems />
        <Tracks />
        <LiveSessions />
        <Proof />
        <Manifesto />
        <Faq />
      </AiHomeShell>
    </div>
  );
}
