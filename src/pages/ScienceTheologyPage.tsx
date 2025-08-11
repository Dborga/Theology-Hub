import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ContentGate } from "@/components/ContentGate";
import { CommentSection } from "@/components/CommentSection";
import { 
  ArrowLeft, 
  Microscope, 
  Apple, 
  Rocket, 
  Globe, 
  Calculator,
  BookOpen,
  Quote
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ScienceTheologyPage = () => {
  const navigate = useNavigate();

  const comparisons = [
    {
      category: "The Apple & Knowledge",
      biblical: "Eve was deceived into eating an apple by a serpent, later known as Satan, who promised her knowledge in exchange for disobeying God. Satan is associated with the number 666.",
      scientific: "Isaac Newton is famously said to have developed his laws of motion and the universal law of gravitation after being struck on the head by an apple in 1666.",
      modern: "Steve Jobs traveled to India in search of inspiration, eventually returning to start Apple Inc., whose logo features a bitten apple. The company's first computer was priced at $666.66.",
      icon: Apple
    },
    {
      category: "Space & the Heavens",
      biblical: "NASA's logo is often noted for resembling a serpent's tongue. The Apollo mission, named after the Greek god of the sun, included a ritual where astronauts performed communion on the moon, breaking bread and drinking wine.",
      scientific: "Modern space exploration through NASA's missions, particularly the Apollo program that successfully landed humans on the moon.",
      modern: "Space exploration continues with missions to Mars and beyond, while maintaining connections to ancient mythological naming conventions.",
      icon: Rocket
    },
    {
      category: "Solar System Design",
      biblical: "We live in a heliocentric solar system, with 'Helios' being a sun god, whose symbol is a globe. The earth's orbital speed is approximately 66,616 mph, though it is often rounded to 67,000 mph.",
      scientific: "The heliocentric model places the Sun at the center of our solar system, with Earth orbiting at an average speed of about 67,000 mph.",
      modern: "Modern astronomy confirms the heliocentric model while studying the precise mechanics of planetary motion and orbital dynamics.",
      icon: Globe
    },
    {
      category: "Carbon & Humanity",
      biblical: "The Bible mentions the number of the beast is a number of a man in Revelation 13:18, and man happens to be a carbon-based organism consisting of 6 protons, 6 neutrons, and 6 electrons.",
      scientific: "Carbon (atomic number 6) is the fundamental building block of organic chemistry and all known life forms on Earth.",
      modern: "Carbon dating, carbon footprints, and carbon-based technology continue to shape our understanding of life and environmental impact.",
      icon: Calculator
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Study Categories
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-divine flex items-center justify-center">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Science & Theology
              </h1>
              <p className="text-muted-foreground">
                Exploring the harmony between scientific discovery and divine revelation
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Opening Scripture */}
        <Card className="divine-card border-primary/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-divine flex items-center justify-center mb-4">
              <Quote className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-xl font-serif text-primary">
              Proverbs 9:10
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg italic text-muted-foreground">
              "The fear of the LORD is the beginning of wisdom, and knowledge of the Holy One is understanding."
            </p>
          </CardContent>
        </Card>

        {/* Core Philosophy */}
        <ContentGate>
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Unity of Truth</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-4">
              <p>
                While it is commonly accepted that science and theology are inherently oppositional 
                and contradictory, we firmly believe they have always been intertwined and will 
                continue to be so, unless altered by those in control of the narrative.
              </p>
              <p>
                Oftentimes, institutions or individuals may choose to elevate one field while 
                undermining the other, driven by motives such as political, religious, or personal 
                biases. Such actions are typically motivated by power, money, greed, or an 
                unrestrained curiosity.
              </p>
              <p className="font-medium text-primary">
                The Holy Scriptures serve as a user manual for this world, authored by the Creator. 
                When viewed through this lens, many elements of our scientific understanding take 
                on new significance.
              </p>
            </CardContent>
          </Card>
        </ContentGate>

        {/* History of Science - Main Content */}
        <ContentGate previewLength={500}>
          <div className="space-y-12">
            {/* History of Science Section */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-3xl font-serif text-center">History of Science</CardTitle>
                <p className="text-center text-muted-foreground">
                  Tracing the spiritual foundations of scientific inquiry from antiquity to modernity
                </p>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
                <div className="space-y-6">
                  <p>
                    In antiquity, scientific inquiry was inseparable from spiritual practice. Pythagoras of Samos (6th century BCE) offers a prime example: he founded a secretive community in Croton that was "half religious and half scientific." The Pythagoreans were essentially a mystical school – a closed brotherhood bound by secret rites – yet they pursued mathematics, astronomy, and music theory with fervor.
                  </p>
                  
                  <p>
                    Pythagoras and his followers believed numbers had divine significance, and they practiced rituals (such as daily sunrise hymns) aimed at purifying the soul. Indeed, Pythagoras had traveled through Egypt and Babylonia, learning from temple priests. In Egypt he underwent initiation into priesthood and adopted Egyptian customs of ritual purity (e.g. sacred dress, vegetarianism). In Babylon he "gladly associated with the Magi" and was instructed in "their sacred rites," even as he mastered "arithmetic and music and other mathematical sciences taught by the Babylonians."
                  </p>

                  <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-3">Ancient Integration</h4>
                    <p>
                      This mingling of spiritual wisdom with technical knowledge typified ancient science. The Babylonian astronomer-priests, for instance, developed advanced mathematics to calculate celestial motions in service of astrology and omen interpretation. One such priest, Nabu-rimanni, serving the moon-god, compiled precise eclipse tables – evidence that religious duty to the gods spurred mathematical astronomy.
                    </p>
                  </div>

                  <p>
                    In Pharaonic Egypt, scholarly knowledge resided in temple "House of Life" libraries where priests "studied and preserved religious texts, astronomy, medicine, and mathematics." The Egyptian priesthood thus functioned as keepers of both spiritual and scientific lore, seeing no divide between healing rituals and medical recipes, or between sacred calendars and astronomical observations.
                  </p>

                  <h4 className="text-xl font-serif font-bold text-foreground mt-8 mb-4">The Islamic Golden Age</h4>
                  
                  <p>
                    Similar patterns prevailed in later cultures. During the Islamic Golden Age (8th–13th centuries) – a period often held as a pinnacle of pre-modern science – scholars operated within a religious worldview and often had mystical leanings. Many Muslim polymaths were devout believers who saw scientific study as uncovering the laws of Allah's creation.
                  </p>

                  <p>
                    For example, the astronomer Al-Biruni (973–1048) not only made groundbreaking measurements of the Earth's radius but also wrote comparisons of India's religions, earning the title "father of comparative religion." The chemist Jabir ibn Hayyan (Geber) practiced alchemy imbued with spiritual and numerological ideas, reflecting the Islamic integration of Greek Hermetic lore.
                  </p>

                  <p>
                    Avicenna (Ibn Sina, 980–1037), perhaps the era's greatest physician-philosopher, explicitly combined Aristotelian science with Neoplatonic theology; he wrote extensive works on metaphysics and the soul alongside his medical canon. Far from being secular, science in medieval Islam flourished under a theological umbrella – Baghdad's renowned House of Wisdom was founded by a caliph seeking to unite all knowledge (Greek philosophy, Persian astronomy, Indian math, etc.) with Islamic thought.
                  </p>

                  <h4 className="text-xl font-serif font-bold text-foreground mt-8 mb-4">The European Renaissance</h4>

                  <p>
                    In the European tradition, the Scientific Revolution itself emerged from an occult-infused Renaissance culture. Hermes Trismegistus – the legendary syncretic sage (reputed author of the Hermetic corpus) – was revered by Renaissance scholars as an ancient font of wisdom, believed to predate even Moses. This Hermetic tradition, "rooted in ancient Egyptian religion, philosophy, science and magic," strongly influenced early modern thinkers.
                  </p>

                  <p>
                    For instance, Giordano Bruno (1548–1600) embraced Hermeticism and the Egyptian god Thoth's lore, advocating an infinite cosmos with stars as suns – an idea for which he was burned at the stake as a heretic. Bruno explicitly mixed Copernican astronomy with mystical magic, invoking Hermes/Apollo as cosmic forces.
                  </p>

                  <div className="p-6 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-3">John Dee: Court Mathematician & Magician</h4>
                    <p>
                      John Dee (1527–1608), Queen Elizabeth's court mathematician, similarly embodied the "magical roots" of science. Dee was a renowned astronomer and navigator, but he was also deeply involved in alchemy, astrology and claimed communication with angels. He saw no conflict between these roles – indeed "the magic and alchemy he practiced were intimately woven together with his investigations into religion, mathematics and natural science."
                    </p>
                  </div>

                  <p>
                    Even towering figures of the Scientific Revolution remained steeped in spirituality. Isaac Newton (1642–1727), often regarded as the epitome of rational science, actually devoted more time to Biblical theology and alchemical experiments than to physics. Newton wrote some 1.3 million words on Biblical prophecy and Church history – far outpacing his publications on mechanics.
                  </p>

                  <p>
                    He obsessively sought the Philosopher's Stone in his alchemy lab and attempted to decode hidden messages in Scripture. Historians have uncovered that "Newton's science was wrapped together with his religious interests to such an extent that the two domains cannot really be considered separately." To Newton, exploring gravity or optics was literally a way to puzzle out God's design in nature.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* The Transition to Secular Science */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">The Transition to Secular Science (1600–1900)</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
                <p>
                  By the 17th century, a shift began: science gradually separated from overt theology and occultism, evolving into a more secular, empirical enterprise. This transition did not occur overnight or without resistance – it was a complex process spanning the Enlightenment and beyond (roughly 1600–1900).
                </p>

                <p>
                  During this period, new norms and institutions crystallized: empirical observation and experiment were exalted, peer-reviewed scientific societies emerged, and universities and journals increasingly insisted on natural (non-supernatural) explanations for phenomena.
                </p>

                <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                  <h4 className="font-serif font-bold text-primary mb-3">The Royal Society of London (1660)</h4>
                  <p>
                    One key milestone was the founding of the Royal Society of London in 1660. Its motto, <em>Nullius in verba</em> ("on the word of no one"), signaled a break from appeals to authority (including religious authority) in explaining nature. The Society and its counterparts in Paris, Berlin, etc. fostered a culture of open inquiry based on evidence and reproducibility.
                  </p>
                </div>

                <p>
                  Yet intriguingly, beneath the veneer of secularism, esoteric currents still flowed. Many early scientists who drove secularization were themselves influenced or supported by secretive spiritual groups. The Freemasons, for example, had a profound (if often under-recognized) role in the infrastructure of Enlightenment science.
                </p>

                <p>
                  Freemasonry in the 18th century encouraged the study of "the hidden mysteries of nature and science" as part of self-improvement. It is no coincidence that a significant fraction of Royal Society members were Freemasons – by some estimates at least 89 of the first 250 Fellows (nearly 36%) were Masons.
                </p>

                <p>
                  The Masonic fraternity provided networking, patronage, and an ideological bridge between mystical and rational pursuits. Freemasons saw no conflict in pursuing rational science – in fact, Masonic lodges often described themselves as devoted to "science and virtue," using symbols like the Temple (architecture, geometry) and tools (compass and square) to allegorize enlightenment.
                </p>
              </CardContent>
            </Card>

            {/* Hypothetical Perspective */}
            <Card className="divine-card bg-gradient-peaceful">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Hypothetical Perspective: If the Ancient "Gods" Were Real</CardTitle>
                <p className="text-muted-foreground">
                  Traces in Modern Society
                </p>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
                <p>
                  Imagine, for the sake of argument, that the supernatural beings and forces ancient scientists revered were in fact real and active. From this hypothetical angle, one can reinterpret many aspects of modern society – especially those touching science, medicine, space, and power – as continuing the involvement of gods and goddesses, albeit in disguised form.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-3 flex items-center gap-2">
                      <Apple className="w-5 h-5" />
                      Medicine and Healing
                    </h4>
                    <p className="text-sm">
                      The universal symbol of medicine is the rod with a serpent. Most medical organizations use the Rod of Asclepius, depicting a single snake coiled around a staff – Asclepius being the Greek god of healing. The serpent staffs from ancient myth still "rule" modern healthcare logos, from the WHO emblem to pharmacy signs.
                    </p>
                  </div>

                  <div className="p-6 bg-background/60 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-3 flex items-center gap-2">
                      <Rocket className="w-5 h-5" />
                      Space Exploration
                    </h4>
                    <p className="text-sm">
                      The planets of our solar system all bear Roman deity names. NASA's programs follow suit: Project Mercury (the wing-footed god), Apollo missions (sun god), and the current Artemis program (Moon goddess). Virtually every NASA mission echoes a deity: Atlas rockets, Gemini missions, Saturn V rocket, Juno probe to Jupiter.
                    </p>
                  </div>

                  <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-3 flex items-center gap-2">
                      <Calculator className="w-5 h-5" />
                      Physics and CERN
                    </h4>
                    <p className="text-sm">
                      CERN houses a prominent statue of Lord Shiva Nataraja – the Hindu god in his cosmic dance of creation and destruction. The facility sits on ground once called Apolliacum, where legend holds that a temple to Apollyon (Apollo in his destroyer aspect) once stood.
                    </p>
                  </div>

                  <div className="p-6 bg-background/60 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-3 flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Politics and Architecture
                    </h4>
                    <p className="text-sm">
                      Washington D.C.'s Capitol features "The Apotheosis of Washington" – a fresco showing Washington being deified among the heavens, flanked by goddesses and encircled by classical gods overseeing American endeavors. The Great Seal on every dollar bill bears the Eye of Providence atop an unfinished pyramid.
                    </p>
                  </div>
                </div>

                <p>
                  Virtually everywhere we look – from medical insignia to space mission names, from legislative artwork to entertainment symbols – we find ourselves surrounded by the fingerprints of old mythologies. If one subscribes to the ancients' belief that symbols and names invoke real power, then modern society could be seen as unknowingly reenacting pagan worship on a grand scale.
                </p>
              </CardContent>
            </Card>

            {/* Counterargument Section */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Counterargument and Refutation: "It's Just Metaphor"</CardTitle>
                <p className="text-muted-foreground">Is that enough?</p>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
                <p>
                  Skeptics will rightly point out that the above interpretation relies on reading in intent where there may be none. The conventional, secular rebuttal goes: Yes, these symbols and names are used, but they are metaphorical, aesthetic, or honorific. Ancient people invoked gods because they "didn't know any better," and modern uses are mere cultural homage or coincidence.
                </p>

                <div className="p-6 bg-destructive/10 rounded-lg border border-destructive/20">
                  <h4 className="font-serif font-bold text-destructive mb-3">The Logical Weakness</h4>
                  <p className="mb-3">
                    However, this counterargument is surprisingly weak when scrutinized logically. Dismissing historical claims as "metaphor or ignorance" can become a non-falsifiable catch-all – much like a religious apologist can claim any inconvenient scripture is "meant metaphorically" to avoid contradiction.
                  </p>
                  <p>
                    A secularist who says "All those references to gods are symbolic" is effectively reinterpreting the past to fit a modern rationalist narrative, rather than addressing the evidence on its own terms.
                  </p>
                </div>

                <p>
                  The ancients consistently wrote and acted as if their gods were quite real – Pythagoreans truly believed in the transmigration of souls and divine numerical harmony; Newton truly believed alchemical secrets were revealed to purified souls by divine illumination. To wave away these convictions as "they didn't know better" is to potentially undermine their intelligence and agency.
                </p>

                <p>
                  Many of these historical figures were extremely intelligent (Newton!); they chose to invest enormous effort in spiritual inquiries. The skeptic must ask: is it credible that generation after generation of brilliant minds "didn't know better" and wasted time on theology or magic, if there were absolutely nothing to those domains?
                </p>

                <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
                  <h4 className="font-serif font-bold text-primary mb-3">Scientific Honesty</h4>
                  <p>
                    From a strict scientific standpoint, one cannot disprove the existence or influence of metaphysical entities, just as one cannot prove them. To assert confidently that "the gods aren't real, the symbols mean nothing" is not a scientifically derived conclusion – it is a philosophical stance.
                  </p>
                </div>

                <p>
                  True logical rigor would admit the possibility, however remote, that unseen intelligences could exist. If one admitted that possibility, then the persistence of god-symbols in critical places might appear in a new light – not proof of anything by itself, but certainly consistent with the hypothetical that influential people might have kept some ancient pacts or beliefs alive.
                </p>

                <p className="font-medium text-primary">
                  In conclusion, the secular skeptic's explanation – that all these occult connections are coincidental, symbolic, or born of ignorance – has an inherent fragility. The historical record shows a strong continuity of spiritual influence, even if transformed, rather than a clean break.
                </p>
              </CardContent>
            </Card>
          </div>
        </ContentGate>

        {/* Biblical Parallel Analysis */}
        <ContentGate previewLength={300}>
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                Parallel Revelations
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Examining correlations between biblical accounts, scientific discoveries, and modern developments
              </p>
            </div>

            {comparisons.map((comparison, index) => (
              <Card key={comparison.category} className="divine-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-soft flex items-center justify-center">
                      <comparison.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-serif">{comparison.category}</CardTitle>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Biblical Perspective */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-sacred text-white">Biblical</Badge>
                        <BookOpen className="w-4 h-4 text-sacred" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.biblical}
                      </p>
                    </div>

                    {/* Scientific Perspective */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary text-white">Scientific</Badge>
                        <Microscope className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.scientific}
                      </p>
                    </div>

                    {/* Modern Application */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">Modern World</Badge>
                        <Globe className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {comparison.modern}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ContentGate>

        {/* Testing Scripture */}
        <ContentGate previewLength={150}>
          <Card className="divine-card bg-gradient-peaceful">
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-center">Testing the Scriptures</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-4">
              <p>
                Reading the Holy Scriptures parallels the concept of the red pill and blue pill from The Matrix. 
                The Scriptures claim to speak about the very world we live in, so it's only logical to view 
                this world through the lens they provide.
              </p>
              
              <p>
                Many people dismiss religion as illogical, often because they claim it's "untestable" or 
                because they attempt to test it using a framework they've constructed themselves. However, 
                if you approach the Holy Scriptures on their own terms, you'll find that they often challenge 
                many of the things humanity has normalized and labeled as good.
              </p>
              
              <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                <p className="font-medium text-primary text-center mb-4">
                  The Key to Understanding
                </p>
                <p className="text-center italic">
                  "If you genuinely want to test the Scriptures, it's important to do so according to their 
                  own teachings—without any preconceived biases. Let the Scriptures speak for themselves, 
                  and you may be surprised by what you discover."
                </p>
              </div>
            </CardContent>
          </Card>
        </ContentGate>

        {/* Study Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="sacred-button">
            <BookOpen className="w-5 h-5 mr-2" />
            Continue Deeper Study
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/')}>
            Explore Other Categories
          </Button>
        </div>

        {/* Comment Section */}
        <CommentSection 
          pageSlug="science-theology" 
          title="Science & Theology Discussion"
        />
      </div>
    </div>
  );
};