import { prototypes } from '../content'
import Reveal from './Reveal'
import VoicePalCard from './VoicePalCard'

export default function Prototypes() {
  return (
    <section className="section prototypes" id="prototypes">
      <div className="container">
        <Reveal as="h2" className="eyebrow section__label">
          Prototypes
        </Reveal>
        {/* Two cards per row, one on small screens. Wrap each new card in its own <Reveal>. */}
        <div className="prototypes__grid">
          <Reveal>
            <VoicePalCard {...prototypes.voicepal} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
