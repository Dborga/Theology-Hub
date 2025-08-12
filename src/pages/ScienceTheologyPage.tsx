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
  Quote,
  Clock,
  Zap,
  Users,
  Eye,
  Crown
} from "lucide-react";
import { useNavigate } from "react-router-dom";
// Using uploaded images for Science & Theology content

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

        {/* Introduction */}
        <ContentGate previewLength={300}>
          <Card className="divine-card">
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-4 pt-6">
              <p>
                Throughout history, science has sought to illuminate the mysteries of the natural world, uncovering truths through observation, experimentation, and logical reasoning. However, the origins of science are intricately woven with spiritual and philosophical pursuits, a blend largely forgotten or dismissed in modern discourse.
              </p>
              <p>
                From the early insights of the Sumerians and Egyptians to the mathematical mysticism of Pythagoras and the profound theories of Kepler, Newton, and Einstein, science has often straddled a line between empirical discovery and spiritual exploration. Secret societies like Freemasonry have also played a significant role in the scientific advancement of the West, emphasizing hidden knowledge and sacred geometry.
              </p>
              <p className="font-medium text-primary">
                By revisiting this historical perspective, we aim to uncover how science, both past and present, may still be guided by forces beyond human understanding.
              </p>
            </CardContent>
          </Card>
        </ContentGate>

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
            {/* The Patriarchs Section */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">The Patriarchs</CardTitle>
                <p className="text-muted-foreground">
                  Scientific minds who saw their work as divine revelation
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Patriarchs Collage */}
                <div className="mb-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                    {/* Top row */}
                    <div className="col-span-1">
                      <img 
                        src="/lovable-uploads/baa6ad91-aa3a-424f-9038-62f661b6a09b.png" 
                        alt="Pythagoras with geometric instruments and sacred symbols" 
                        className="w-full h-40 object-cover rounded-lg border border-primary/20"
                      />
                      <p className="text-xs text-center text-primary font-medium mt-1">Pythagoras</p>
                    </div>
                    <div className="col-span-1">
                      <img 
                        src="/lovable-uploads/565955af-5314-4bd7-b49b-2b3ab4cd8dce.png" 
                        alt="Aristotle, ancient Greek philosopher and scientist" 
                        className="w-full h-40 object-cover rounded-lg border border-sacred/20"
                      />
                      <p className="text-xs text-center text-sacred font-medium mt-1">Aristotle</p>
                    </div>
                    <div className="col-span-1">
                      <img 
                        src="/lovable-uploads/b8dd4a65-24ec-4aa8-afbb-c182ad464bd0.png" 
                        alt="Ptolemy with astronomical instruments and celestial sphere" 
                        className="w-full h-40 object-cover rounded-lg border border-primary/20"
                      />
                      <p className="text-xs text-center text-primary font-medium mt-1">Ptolemy</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {/* Bottom row */}
                    <div className="col-span-1">
                      <img 
                        src="/lovable-uploads/58e8e1fb-8b58-4a0c-ba18-07b48210a865.png" 
                        alt="Copernicus with astronomical instruments" 
                        className="w-full h-40 object-cover rounded-lg border border-sacred/20"
                      />
                      <p className="text-xs text-center text-sacred font-medium mt-1">Copernicus</p>
                    </div>
                    <div className="col-span-1">
                      <img 
                        src="/lovable-uploads/cfc45cda-885d-4596-a959-2d4308356374.png" 
                        alt="Isaac Newton, father of modern physics" 
                        className="w-full h-40 object-cover rounded-lg border border-primary/20"
                      />
                      <p className="text-xs text-center text-primary font-medium mt-1">Newton</p>
                    </div>
                  </div>
                </div>
                
                <p className="prose prose-lg max-w-none text-foreground">
                  Some of the greatest scientific minds throughout history believed that their discoveries were not just about facts and equations, but also about uncovering spiritual truths. These scientists—like Pythagoras, Kepler, and Newton—saw their work as a way to connect with the divine, and their beliefs about God, the universe, and the natural order shaped their ideas.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 bg-primary-soft/50 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-2 flex items-center gap-2">
                      <Calculator className="w-5 h-5" />
                      Pythagoras
                    </h4>
                    <p className="text-sm text-foreground">
                      Believed in the harmony of the spheres, suggesting celestial bodies moved according to mathematical equations, producing divine music. His concept tied mathematical principles to Apollo, the Greek god of music and prophecy.
                    </p>
                  </div>

                  <div className="p-4 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Ptolemy & Aristotle
                    </h4>
                    <p className="text-sm text-foreground">
                      Ptolemy's geocentric model bridged Greek and Egyptian knowledge in Alexandria, connected to Thoth, the Egyptian god of wisdom. Aristotle's cosmic order reflected Zeus, the ruler of natural law.
                    </p>
                  </div>

                  <div className="p-4 bg-primary-soft/50 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-2 flex items-center gap-2">
                      <Rocket className="w-5 h-5" />
                      Copernicus
                    </h4>
                    <p className="text-sm text-foreground">
                      The heliocentric model places the Sun at the center, derived from Helios, the ancient Greek sun god. This revolutionary shift connected cosmic order to solar divinity.
                    </p>
                  </div>

                  <div className="p-4 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-2 flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      Kepler
                    </h4>
                    <p className="text-sm text-foreground">
                      His laws of planetary motion sought celestial harmony, resonating with the ancient Greek concept of the Music of the Spheres, rooted in Apollo's divine order.
                    </p>
                  </div>

                  <div className="p-4 bg-primary-soft/50 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-2 flex items-center gap-2">
                      <Apple className="w-5 h-5" />
                      Newton
                    </h4>
                    <p className="text-sm text-foreground">
                      His gravity insight sparked by an apple in 1666 can be symbolically linked to the biblical story of the Tree of Knowledge and the number 666 associated with forbidden knowledge.
                    </p>
                  </div>

                  <div className="p-4 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-2 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Einstein
                    </h4>
                    <p className="text-sm text-foreground">
                      His theory of relativity can be connected to the Hindu god Vishnu, depicted reclining on the serpent Ananta in a cosmic ocean, representing the timeless nature of spacetime.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Secret Societies and Science */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">The Hidden Influence: Secret Societies and Science</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/ff9a3636-2bc8-42f0-9a5f-477f0604261d.png" 
                    alt="Masonic symbolism featuring George Washington and sacred geometry" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>

                <p className="prose prose-lg max-w-none text-foreground">
                  Secret societies like Freemasonry have played a mysterious yet significant role in the history of science. Many of the ideas and discoveries that shaped modern science were influenced by spiritual and mystical beliefs passed down through these societies.
                </p>

                <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
                  <h4 className="font-serif font-bold text-primary mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Freemasonry and the Royal Society
                  </h4>
                  <p className="mb-3">
                    Founded in 1660, the Royal Society's mission was to promote scientific knowledge. Many early members were Freemasons, including Sir Christopher Wren (architect and scientist) and Robert Boyle (pioneer of modern chemistry).
                  </p>
                  <p>
                    As Freemasons, both Wren and Boyle sought to reconcile science with spiritual belief, using their Masonic frameworks of sacred geometry and the pursuit of hidden knowledge. They viewed scientific inquiry as a form of divine work.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-background/60 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-3">Benjamin Franklin</h4>
                    <p className="text-sm">
                      An active Freemason who conducted groundbreaking electricity experiments. As a Founding Father, he spread Freemasonry's ideals of intellectual inquiry to the American colonies, establishing it as a force in both political and scientific arenas.
                    </p>
                  </div>

                  <div className="p-4 bg-background/60 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-3">NASA Connections</h4>
                    <p className="text-sm">
                      Many early astronauts and engineers were Freemasons, including Buzz Aldrin. The spiritual aspects of space exploration—sacred geometry in spacecraft designs and Masonic symbols carried to the moon—point to continued intertwining of these traditions.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Industrial Revolution and the Watchers */}
            <Card className="divine-card bg-gradient-peaceful">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">The Industrial Revolution and the Watchers</CardTitle>
                <p className="text-muted-foreground">
                  Ancient prophecy meets modern technology
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/575dd935-8a89-4e74-b084-a3b844ed070b.png" 
                    alt="Occult symbolism and esoteric traditions" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>

                <div className="p-6 bg-destructive/10 rounded-lg border border-destructive/20">
                  <h4 className="font-serif font-bold text-destructive mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    The Calculation
                  </h4>
                  <p className="mb-3">
                    According to the Book of Enoch, the Watchers were imprisoned for 70 generations. In Psalms 90:10, a generation is about 70 years. Multiplying 70 years by 70 generations equals 4,900 years.
                  </p>
                  <p className="font-medium">
                    Starting from the time of Enoch (around 3182-3082 BC), adding 4,900 years lands us in the late 1800s to early 1900s—precisely when the Industrial Revolution occurred.
                  </p>
                </div>

                <p className="prose prose-lg max-w-none text-foreground">
                  For thousands of years, humanity progressed with relatively simple tools. Then, seemingly out of nowhere, we leaped into an era of machines, trains, cars, computers, and space travel. Was this sudden burst of progress purely human achievement, or could the Watchers, after serving their sentence, have resumed their influence on mankind?
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-background/60 rounded-lg border border-primary/20">
                    <h4 className="font-serif font-bold text-primary mb-3">Forbidden Knowledge</h4>
                    <p className="text-sm">
                      The Watchers taught humanity astrology, medicine, enchantments, and various scientific skills. Their release could explain the unprecedented technological advancement alongside moral decline during the Industrial Revolution.
                    </p>
                  </div>

                  <div className="p-4 bg-background/60 rounded-lg border border-sacred/20">
                    <h4 className="font-serif font-bold text-sacred mb-3">Moral Implications</h4>
                    <p className="text-sm">
                      The 19th century saw scientific endeavors challenging religious beliefs (Darwin's Origin of Species) and the rise of secret societies like the Hermetic Order of the Golden Dawn, merging occult knowledge with scientific exploration.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Modern Scientific Reflection */}
            <Card className="divine-card">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Reflection on Modern Science</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
                <p>
                  My perspective on the patriarchs of science, whether modern or ancient, is similar to how I view religious individuals. The key difference is that those committed to religious work glorify their god through their discoveries and theories, while scientists glorify themselves and "The Universe," as if they claim ownership of the part they unravel for mankind.
                </p>

                <div className="p-6 bg-primary/10 rounded-lg border border-primary/20">
                  <h4 className="font-serif font-bold text-primary mb-3">The Needle in the Haystack</h4>
                  <p className="mb-3">
                    Imagine hiding a needle in a haystack covering Texas (268,597 square miles). While finding it in 6 months would be extraordinary, it doesn't mean the needle belongs to the finder—they merely uncovered what was always there.
                  </p>
                  <p>
                    Similarly, scientific discoveries don't belong to scientists. They uncover truths that already exist, facilitating the universe's operation as intended by its Creator.
                  </p>
                </div>

                <p>
                  I see a parallel between scientists working through equations to prove theories about the universe and religious individuals poring over scripture to gain divine revelation. Pythagoreans, for example, sought knowledge from their god, Apollo, through mathematical equations. While modern science dismisses such spiritual ideas, I believe these influences persist.
                </p>

                <p>
                  The same forces that impacted ancient scholars continue to affect modern scientists. Those who delve deeply into these matters might attract spirits or entities with the knowledge they seek, and depending on whom they please, these beings reveal secrets to them.
                </p>

                <div className="p-6 bg-sacred/10 rounded-lg border border-sacred/20">
                  <h4 className="font-serif font-bold text-sacred mb-3">The Ultimate Questions</h4>
                  <p>
                    While discovering theories that explain how our universe operates is impressive, they still do not answer the deeper questions of who or what put these systems in place and why they function as they do. My true interest lies in understanding who is responsible for the existence of these planets and who governs their movements.
                  </p>
                </div>

                <p className="font-medium text-primary">
                  I believe God holds all knowledge of the cosmos, and acknowledging Him humbles even the most accomplished experts. God made these truths difficult to discover because understanding them isn't our primary purpose. Humanity's insatiable lust for knowledge, as history has shown, will ultimately lead to its downfall.
                </p>
              </CardContent>
            </Card>
          </div>
        </ContentGate>

        {/* Final Conclusion */}
        <Card className="divine-card bg-gradient-sacred">
          <CardHeader>
            <CardTitle className="text-2xl font-serif text-center text-white">Conclusion</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none text-white space-y-4">
            <p>
              It's unfortunate how the modern scientific community remains ignorant of the profound impact spirituality had on the very knowledge they so love and cherish today. They refuse to entertain the idea, convinced they hold the intellectual high ground, fearing that engaging in anything supernatural would ruin their reputation.
            </p>
            
            <p>
              Modern science has shifted from what it once was for many of its ancient patriarchs—a means to understand the work of the divine—to a tool that mankind utilizes to gain fame, money, and glory for himself, from the government and from the people.
            </p>
            
            <div className="p-6 bg-white/10 rounded-lg border border-white/20">
              <p className="font-medium text-center">
                "After all, why should I listen to someone explaining what Orion's Belt is when I know the One who can loosen it?"
              </p>
            </div>
            
            <p>
              As mentioned above, spirituality laid the foundation of science, bringing forth brilliant individuals who shaped our understanding of the universe. Although I am not pleased that mankind is contacting these spirits for scientific revelation, I believe acknowledging their influence presents an opportunity to open up discussions on the topic.
            </p>
            
            <p className="font-medium">
              These spirits, I believe, take far more in return for the small knowledge they share with mankind. Their involvement in inspiring humanity doesn't end with science but extends into almost every aspect of our existence.
            </p>
          </CardContent>
         </Card>

         {/* Cosmos Section */}
         <Card className="divine-card">
           <CardHeader>
             <CardTitle className="text-3xl font-serif text-center">Cosmos</CardTitle>
             <p className="text-center text-muted-foreground">
               The wandering stars and their spiritual significance
             </p>
           </CardHeader>
           <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
             <p>
               The word "planet" originates from the Greek term "πλανήτης" (planētēs), meaning "wanderer" or "wandering star." This concept has intriguing connections to Christian theology, where stars are often referred to interchangeably as angels. If we consider stars as angels, then who are the wandering stars?
             </p>
             
             <p>
               According to the Book of Enoch, just as humans have responsibilities on Earth, angels have their own duties, including managing the movement of celestial bodies. However, angels possess free will and can choose to neglect these heavenly chores. Nonetheless, they must face the consequences of their disobedience.
             </p>
             
             <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
               <p className="font-medium">
                 I believe that these wandering stars are those angels who refused to fulfill their purpose. As a result, they are revered as gods by humanity for the knowledge they impart about the heavens. I interpret these wandering stars as the angels mentioned in 2 Peter 2:4, who sinned and fell from grace.
               </p>
             </div>

             <p>
               To make the connections between theology, esoteric traditions, and planetary symbolism clearer, it is important to understand that in both ancient and modern thought, celestial objects have been perceived not only as physical entities but also as spiritual messengers. Just as stars in biblical texts are frequently associated with angels, so too did various ancient cultures view the planets as divine agents governing different aspects of life on Earth.
             </p>
           </CardContent>
         </Card>

         {/* Planets Section */}
         <Card className="divine-card">
           <CardHeader>
             <CardTitle className="text-2xl font-serif">Planets: Celestial Bodies and Their Esoteric Connections</CardTitle>
           </CardHeader>
           <CardContent className="space-y-8">
             <div className="prose prose-lg max-w-none text-foreground space-y-6">
               <h3 className="text-xl font-serif font-bold text-primary">Scientific Perspective</h3>
               <p>
                 While modern science examines celestial bodies through the lens of physics and mathematics, ancient traditions saw deeper spiritual significance in these same phenomena. These two perspectives are not necessarily at odds but rather reflect different layers of understanding the cosmos.
               </p>
               
               <p>
                 In modern astronomy, the eight planets in our solar system are understood in terms of their orbits, masses, and interactions with each other through gravity. However, recent studies in astrophysics have shown that the geometry of planetary systems reflects deeper mathematical principles, echoing ideas from ancient philosophies.
               </p>

               <div className="p-6 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                 <p>
                   Researchers have found that the arrangement of planets can create orbital resonances—mathematical relationships where the gravitational pull between planets stabilizes their orbits. These discoveries show that the ancient belief in cosmic harmony is not entirely at odds with contemporary science.
                 </p>
               </div>

               <h3 className="text-xl font-serif font-bold text-primary mt-8">Esoteric and Mythological Associations</h3>
               
               <p>
                 In many ancient cultures, planets were not just physical objects but were imbued with spiritual significance. In ancient Mesopotamia, the movement of planets like Jupiter (Marduk) and Venus (Ishtar) were seen as direct messages from the gods.
               </p>

               <div className="grid md:grid-cols-2 gap-6 my-8">
                 <div className="space-y-4">
                   <h4 className="font-serif font-bold text-foreground">Greek & Roman Pantheon</h4>
                   <div className="space-y-2">
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 bg-gradient-divine rounded-full"></div>
                       <span><strong>Mercury (Hermes)</strong> - Communication and travel</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 bg-gradient-divine rounded-full"></div>
                       <span><strong>Venus (Aphrodite)</strong> - Love and beauty</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 bg-gradient-divine rounded-full"></div>
                       <span><strong>Mars (Ares)</strong> - War and conflict</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 bg-gradient-divine rounded-full"></div>
                       <span><strong>Jupiter (Zeus)</strong> - King of the gods</span>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="w-3 h-3 bg-gradient-divine rounded-full"></div>
                       <span><strong>Saturn (Cronus)</strong> - Time and harvest</span>
                     </div>
                   </div>
                 </div>
                 
                 <div className="space-y-4">
                   <h4 className="font-serif font-bold text-foreground">Hindu Navagraha</h4>
                   <p className="text-sm text-muted-foreground">
                     In Hinduism, the Navagraha are nine celestial deities linked to planets, each influencing different aspects of human destiny. Mars (Mangala) is the god of war and celibacy, while Venus (Shukra) is associated with wealth and pleasure.
                   </p>
                 </div>
               </div>

               <h3 className="text-xl font-serif font-bold text-primary mt-8">Astrological and Spiritual Influences</h3>
               
               <p>
                 For readers unfamiliar with astrology or Hermeticism, it is important to understand that in these systems, planets are not just symbols, but actual forces believed to influence human life. Each planet's movements and positions within the zodiac are said to affect different aspects of an individual's personality, behavior, and fate.
               </p>

               <div className="grid md:grid-cols-3 gap-4 my-6">
                 <div className="p-4 bg-background/60 rounded-lg border border-primary/20">
                   <h4 className="font-bold text-primary mb-2">Astrology</h4>
                   <p className="text-sm">Planets rule zodiac signs and influence personality traits and life events through their positions and movements.</p>
                 </div>
                 <div className="p-4 bg-background/60 rounded-lg border border-sacred/20">
                   <h4 className="font-bold text-sacred mb-2">Hermeticism</h4>
                   <p className="text-sm">Planets serve as intermediaries between the divine and human realms, following the principle "As above, so below."</p>
                 </div>
                 <div className="p-4 bg-background/60 rounded-lg border border-primary/20">
                   <h4 className="font-bold text-primary mb-2">Kabbalah</h4>
                   <p className="text-sm">Planets are linked to the Sephirot, representing different aspects of God's interaction with the universe.</p>
                 </div>
               </div>

               <h3 className="text-xl font-serif font-bold text-primary mt-8">Spiritual Connections and Cosmic Symbols</h3>
               
               <p>
                 The spiritual significance of celestial bodies is further emphasized in esoteric and occult traditions. The Testament of Solomon, the Lesser Key of Solomon, and Enochian magic provide detailed accounts of how planets are linked to spiritual and mystical influences.
               </p>

               <div className="space-y-6 mt-6">
                 <div className="p-6 bg-gradient-peaceful rounded-lg border border-primary/20">
                   <h4 className="font-serif font-bold text-primary mb-3">
                     <Crown className="w-5 h-5 inline mr-2" />
                     Pentagram and Venus
                   </h4>
                   <p>
                     The pentagram, often associated with occult practices, has connections to the planet Venus. The planet's orbit, when plotted over time, creates a nearly perfect pentagram shape in the sky. This geometric pattern has been revered in various esoteric traditions, symbolizing the goddess Venus and embodying the principles of love, beauty, and harmony.
                   </p>
                 </div>

                 <div className="p-6 bg-gradient-sacred rounded-lg border border-sacred/20 text-white">
                   <h4 className="font-serif font-bold mb-3">
                     <Eye className="w-5 h-5 inline mr-2" />
                     Hexagram and Saturn
                   </h4>
                   <p>
                     The hexagram, commonly known as the Star of David, also appears in various occult traditions as the Seal of Solomon. This symbol has connections to Saturn, a planet associated with time, limitation, and discipline in astrology. The hexagram, with its interlocking triangles, symbolizes the union of opposites—spirit and matter.
                   </p>
                 </div>

                 <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
                   <h4 className="font-serif font-bold text-primary mb-3">
                     <Zap className="w-5 h-5 inline mr-2" />
                     Lucifer's Sigil and Cosmic Entities
                   </h4>
                   <p>
                     The sigil of Lucifer, a well-known symbol in demonology, bears a striking resemblance to certain astronomical diagrams, such as the paths of planetary conjunctions. This connection between cosmic patterns and demonic symbols suggests that ancient observers saw the movements of the heavens as reflections of spiritual battles and cosmic order.
                   </p>
                 </div>
               </div>

               <div className="p-6 bg-background/60 rounded-lg border border-primary/20 mt-6">
                 <h4 className="font-serif font-bold text-primary mb-3">Sacred Geometry and Cosmic Patterns</h4>
                 <p>
                   Sacred geometry, which underlies much of modern architecture and design, is deeply rooted in both Masonic tradition and ancient spiritual beliefs. The shapes found in the natural world, such as the spiral of galaxies or the hexagonal storms on Saturn, are seen as manifestations of divine order. These cosmic patterns are reflected in spiritual symbols used in rituals, reinforcing the idea that the universe itself is a sacred, living entity.
                 </p>
               </div>
             </div>
           </CardContent>
         </Card>

         {/* Reflection Section */}
         <Card className="divine-card">
           <CardHeader>
             <CardTitle className="text-2xl font-serif">Reflection</CardTitle>
           </CardHeader>
           <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
             <p>
               It's pretty amazing what we've achieved by exploring the cosmos so far, and how it benefits us in ways that go way beyond just our daily routines. We've proven theories that once seemed like wild ideas—black holes, the expansion of the universe, the makeup of distant planets—and they've completely changed how we live.
             </p>
             
             <p>
               Technologies we use all the time, like GPS, satellite communication, better weather forecasting, and even more efficient solar energy, all came from our quest to understand space. Plus, medical imaging techniques like MRIs and CT scans? Those came from space-based technology too.
             </p>

             <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
               <h4 className="font-serif font-bold text-primary mb-3">The Cost of Knowledge</h4>
               <p>
                 But these advancements come at a great cost. As of today, the world has spent an estimated <strong>$1.35 to $1.4 trillion</strong> exploring space. This colossal figure includes the efforts of NASA, the European Space Agency, Roscosmos, China's CNSA, India's ISRO, and contributions from private companies like SpaceX and Blue Origin.
               </p>
             </div>

             <p>
               Now, if you put that number next to what it would take to end world hunger, it's hard not to notice the difference. It's estimated that solving world hunger would cost around <strong>$330 billion to $450 billion over 10 years</strong>. That includes immediate food aid, building sustainable farming systems, and tackling poverty and climate change, which are big drivers of hunger.
             </p>

             <p>
               And the same could be said about another humanitarian crisis: modern slavery. Right now, an estimated 50 million people are living in some form of slavery, with 4.9 million trapped in sexual exploitation. Experts estimate that ending slavery globally would cost around <strong>$150 billion</strong>, a much smaller figure compared to what we've spent on space.
             </p>

             <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
               <p className="font-medium text-primary">
                 When you put these numbers side by side, it really highlights the choices we face as a global society. We've made incredible progress in understanding the universe, but it's worth asking—are we investing enough in solving the urgent problems right here on Earth?
               </p>
             </div>

             <p>
               This is not because I consider myself a saint or a morally superior individual, more concerned with these issues than anyone else. It is simply an observation of where we stand as a society. Science, in its current form, often leaves no room for the notion of a divine being.
             </p>

             <p>
               Although I understand that morality and science are unrelated subjects, I believe it would be far more beneficial to humanity to use the brilliance and resources of these individuals to improve life on the planet we currently inhabit, rather than seeking other habitable worlds only to potentially corrupt them as well.
             </p>

             <div className="p-6 bg-sacred-soft/50 rounded-lg border border-sacred/20">
               <h4 className="font-serif font-bold text-sacred mb-3">A Biblical Perspective</h4>
               <p>
                 From a biblical perspective, the pursuit of knowledge often leads to destruction and greed. If we are, in fact, created beings, it seems clear that our purpose is not to unravel the mysteries of the universe, but something much simpler: to worship and care for one another.
               </p>
             </div>

             <p>
               I believe our theories are influenced by these fallen angels, who were once tasked with overseeing the cosmos but no longer hold that position due to their disobedience. Many cosmic theories and names seem to trace back to these "wandering stars," whether through word translations, as demonstrated with the word 'planet,' or through direct references, such as the name of our solar system, which is heliocentric.
             </p>
           </CardContent>
         </Card>

         {/* Updated Conclusion */}
         <Card className="divine-card bg-gradient-sacred">
           <CardHeader>
             <CardTitle className="text-2xl font-serif text-white">Conclusion</CardTitle>
           </CardHeader>
           <CardContent className="prose prose-lg max-w-none text-white space-y-4">
             <p>
               While modern science has made remarkable discoveries about the universe, the concept of wandering stars—those celestial beings who abandoned their divine responsibilities—serves as a cautionary tale. These rebellious forces continue to influence humanity's pursuit of knowledge, often driving us toward endless curiosity that is never truly satisfied.
             </p>
             <p>
               With each new discovery or accomplishment, humanity's hunger for more grows, leading to an ever-expanding quest that consumes vast resources. Billions are spent on advanced technologies and equipment aimed at detecting life or proving scientific theories, while much of the world still struggles with basic survival, facing starvation and suffering.
             </p>
             <p>
               The influence of these wandering stars is not merely intellectual; it leads to a gradual decline in moral values. Mankind, driven by curiosity, is enslaved by its own desires, lusts, and the idols it creates—whether in the form of leaders, technology, or false ideologies.
             </p>
             <p className="font-bold">
               Yet, this relentless pursuit only deepens the chains that bind humanity, as the gap between technological advancement and moral integrity widens. The wandering stars, in their rebellion, continue to exert their influence, leading humanity astray in the name of knowledge and progress, while true wisdom and moral clarity are left behind.
             </p>
           </CardContent>
          </Card>

          {/* NASA and Occult Symbolism Section */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-3xl font-serif text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NASA: The Spiritual and Occult Symbolism Behind Space Exploration
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
              <p>
                In this page, we will explore how NASA's scientific achievements, especially its space missions, may be influenced by ancient esoteric traditions and occult symbolism. By analyzing specific missions, such as the Apollo Program and their associated rituals, we will uncover how these endeavors extend beyond mere technological progress, tapping into a hidden spiritual dimension.
              </p>
              <p>
                When we take a closer look at NASA's space missions, it's clear that there's more at play than just science and technology. There's a deeper layer of spiritual symbolism and occult influence woven into these endeavors, drawing from ancient traditions and esoteric beliefs. Whether it's the symbolic names of missions like Apollo, or the celestial alignments that coincide with key events, NASA's work seems to touch on something beyond the physical world. By exploring these connections, we can start to see how their missions might reflect a search for hidden knowledge and spiritual understanding, not just scientific discovery.
              </p>
              <p>
                As we explore NASA's role in space exploration, we must consider that its scientific achievements may not be purely technological but are also influenced by hidden spiritual or occult practices. NASA, founded during a period of rapid scientific and technological advancement, has deep symbolic roots connected to ancient traditions. The Apollo Program, which aimed to land humans on the Moon, offers a compelling case study in this regard. By examining the spiritual undertones and symbolic meanings embedded in NASA's missions, we can see how these endeavors might align with esoteric traditions, potentially honoring ancient deities.
              </p>

              <div className="space-y-8 mt-8">
                {/* The Apollo Program */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    The Apollo Program: More Than Just a Moon Landing
                  </h3>
                  <div className="mb-6">
                    <img 
                      src="/lovable-uploads/4cbb9380-12d6-4a38-9555-0d60e5c1e658.png" 
                      alt="NASA Apollo mission logo featuring celestial imagery" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <p>
                      NASA's Apollo Program is celebrated for landing humans on the Moon, with Apollo 11's success on July 20, 1969, as its crowning achievement. While this monumental event captured the world's imagination, there is a deeper, symbolic layer to the mission that goes beyond science. The name "Apollo" itself is a reference to the Greek god of the sun, prophecy, and knowledge—a deity historically associated with enlightenment and divine insight. In occult and esoteric traditions, invoking the name of a deity such as Apollo is not accidental; it represents a quest for hidden knowledge and enlightenment.
                    </p>
                    <p>
                      Moreover, the moon landing took place under unique celestial conditions. On the day of the landing, the three stars of Orion's Belt aligned with the Moon's horizon. In esoteric practices, celestial alignments such as the conjunction of Orion's Belt with significant cosmic bodies are believed to serve as gateways or portals to the divine. Orion's Belt has long been associated with Osiris, the ancient Egyptian god of the afterlife and resurrection. Thirty-three minutes after landing, astronaut Buzz Aldrin—who was a 33rd-degree Scottish Rite Freemason—performed a ceremony involving wine and bread, a communion-like ritual reminiscent of ancient offerings to gods like Osiris.
                    </p>
                    <p>
                      According to researchers, the specific landing site—the Sea of Tranquility—was not only chosen for its practicality but also for its celestial alignment with Orion's Belt. This interpretation points to deeper esoteric influences guiding the Apollo mission, possibly reflecting Freemasonry's spiritual worldview. The involvement of Farouk El-Baz, a NASA scientist with connections to ancient Egyptian religion, further strengthens this connection.
                    </p>
                  </div>
                </div>

                {/* The Role of Freemasonry */}
                <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    The Role of Freemasonry and the Number 33
                  </h3>
                  <p>
                    Freemasonry, a secret society known for its use of sacred geometry and spiritual symbolism, has a profound influence on NASA's history. In Masonic traditions, the number 33 symbolizes the pinnacle of spiritual enlightenment and mastery. By embedding this number in key NASA missions—such as White Sands Missile Range's Launchpad 33 and the first shuttle mission landing on Runway 33—NASA could be subtly invoking these ancient principles, suggesting that their space exploration goals are aligned with the Masonic pursuit of cosmic knowledge and control.
                  </p>
                </div>

                {/* Operation Dominic and Operation Fishbowl */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Operation Dominic and Operation Fishbowl: Esoteric Naming and Symbolism
                  </h3>
                  <div className="space-y-4">
                    <p>
                      NASA's connection to spiritual symbolism extends beyond the Apollo Program. In 1962, the United States conducted a series of nuclear tests under the name Operation Dominic, which included a subset known as Operation Fishbowl. The name "Dominic" comes from the Latin for "of the Lord," and when combined with "Fishbowl," it can be interpreted as "Fishbowl of the Lord." In esoteric and biblical symbolism, a 'fishbowl' can represent the firmament or the heavens, with 'Fishbowl of the Lord' suggesting a cosmic enclosure under divine observation or judgment.
                    </p>
                    <p>
                      The high-altitude nuclear tests conducted during Operation Fishbowl were designed to study the effects of nuclear explosions in the upper atmosphere. These tests are a modern reflection of humanity's quest to understand and control the forces of nature, much like the alchemical pursuits of turning base metals into gold. Just as alchemists sought hidden spiritual knowledge through their experiments, these tests can be viewed as humanity's attempt to manipulate the heavens and unlock the secrets of the universe.
                    </p>
                  </div>
                </div>

                {/* Wernher von Braun */}
                <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Wernher von Braun
                  </h3>
                  <div className="mb-6">
                    <img 
                      src="/lovable-uploads/3f040c79-a024-4aa2-95a5-6b130b5dbd03.png" 
                      alt="Wernher von Braun at NASA with colleague" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <p>
                      Wernher von Braun, one of NASA's key figures, also highlights the intersection of science and spirituality within the agency. Known for developing the Saturn V rocket, von Braun was deeply religious. His gravestone, inscribed with Psalm 19:1—"The heavens declare the glory of God; the skies proclaim the work of his hands"—speaks to this belief.
                    </p>
                    <p>
                      According to his associate Dr. Carol Rosin, von Braun warned of a sequence of fabricated threats—communism, terrorism, rogue nations, and extraterrestrial dangers—that would be used to justify the militarization of space. If we take Dr. Carol's statement—"Their last card is the alien card"—and analyze it in light of modern-day genetic manipulation, the picture becomes clearer.
                    </p>
                    <p>
                      Based on everything I've studied, the Nephilim—those hybrid beings of half-human, half-angel origin described in the Bible—represent evil forces that continue to affect humanity. But today, their reappearance wouldn't be in their original form. Instead, they might manifest in new, artificially created bodies, perhaps even more sinister than before.
                    </p>
                    <p>
                      It's interesting that Elon Musk just introduced his new creation, "We, Robot," a significant step toward integrating AI with physical bodies. This also brings to mind Wernher von Braun's 1950s book Project Mars: A Technical Tale, where he speculates that Mars' government is led by a figure called "Elon"—a curious coincidence given Musk's ambitions in space.
                    </p>
                    <p>
                      The image depicted above is of a demon named Lam, which was drawn by the renowned occultist Aleister Crowley after he claimed to have summoned the spirit. This is particularly intriguing as the figure closely resembles what is commonly referred to today as a 'grey alien.'
                    </p>
                  </div>
                </div>

                {/* NASA's Occult Symbolism */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    NASA's Occult Symbolism and Hidden Agendas
                  </h3>
                  <div className="mb-6 flex gap-4">
                    <div className="flex-1">
                      <img 
                        src="/lovable-uploads/f5400c47-f4b3-495d-a8c2-4988f868bb26.png" 
                        alt="NASA Artemis program logo" 
                        className="w-full h-32 object-contain rounded-lg"
                      />
                    </div>
                    <div className="flex-1">
                      <img 
                        src="/lovable-uploads/fb04c4f4-c6d7-4c1c-b125-be538c4f9caa.png" 
                        alt="Masonic symbolism and Freemasonry traditions" 
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p>
                      NASA's occult symbolism extends to its logos and names, reinforcing the idea that its missions may carry deeper, esoteric meanings. For instance, the NASA logo has often been compared to a serpent's tongue, a symbol historically associated with deception and esoteric knowledge. Interestingly, the Hebrew word נָשָׂא ("nasa") has two potential meanings depending on the placement of the dot (called a dagesh). When the dot is on the left, it reads "nasa" (נָשָׂא), meaning "to carry" or "to lift up," which aligns with NASA's role in space exploration. However, when the dot is on the right, it reads "nasha" (נָשָׁא), meaning "to deceive" or "to lead astray."
                    </p>
                    <p>
                      The serpent's tongue, a prominent feature in esoteric traditions, is often a symbol of deception, manipulation, and hidden knowledge. In the Bible, the serpent deceived Eve in the Garden of Eden, leading humanity astray. The parallels between NASA's logo and this ancient symbol of deception suggest that its mission might be more than just advancing scientific knowledge—it may be part of a grander plan to mislead humanity.
                    </p>
                    <p>
                      Researcher Richard Hoagland has pointed out that many NASA missions involve sacred geometric patterns and numerological alignments. These details, often dismissed by the public, suggest that NASA operates under principles of esoteric symbolism, mirroring the ancient belief in celestial bodies as divine or demonic entities.
                    </p>
                  </div>
                </div>

                {/* NASA Reflection */}
                <div className="p-6 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                  <h3 className="text-2xl font-serif font-bold text-sacred mb-4">
                    Reflection on NASA
                  </h3>
                  <div className="space-y-4">
                    <p>
                      NASA has undeniably contributed greatly to mankind. Their development of satellite communication has revolutionized global connectivity, while advancements in medical technology have saved countless lives. However, despite these accomplishments, I remain skeptical of their broader agenda, especially when viewed through a Biblical lens.
                    </p>
                    <p>
                      In 2 Thessalonians 2:9-11, it states: "The coming of the lawless one will be in accordance with how Satan works. He will use all sorts of displays of power through signs and wonders that serve the lie, and all the ways that wickedness deceives those who are perishing."
                    </p>
                    <p>
                      According to this passage, a significant lie is coming, one allowed by God because people have rejected the truth. That's why I believe organizations like NASA, and science in general, could be used as powerful tools to fulfill this prophecy. We are constantly presented with wonders that we, as individuals, cannot verify, leaving us to rely on the word of others.
                    </p>
                    <p>
                      I encourage Christians to consider what this deception mentioned in Thessalonians might be, so we can develop a list of possibilities and remain watchful.
                    </p>
                  </div>
                </div>

                {/* NASA Conclusion */}
                <div className="p-6 bg-gradient-divine rounded-lg text-white">
                  <h3 className="text-2xl font-serif font-bold mb-4">
                    NASA Conclusion
                  </h3>
                  <div className="space-y-4">
                    <p>
                      In conclusion, while NASA's achievements in science and technology have undeniably benefited humanity, there seems to be a deeper layer that goes beyond the surface. The connections between NASA's missions and ancient esoteric symbolism raise questions about the spiritual and occult influences that might be guiding their work.
                    </p>
                    <p>
                      When we view all of this through the lens of biblical prophecy, particularly 2 Thessalonians 2:9-11, it becomes clear that we could be living in a time where deception plays a major role. NASA's missions, with all their hidden symbolism, might be part of a larger plan that prepares the way for the lawless one mentioned in Scripture.
                    </p>
                    <p>
                      For Christians, this is a reminder to stay vigilant. We shouldn't be too quick to accept displays of power and wonder without considering the potential for deception. Ultimately, the search for truth—whether through science or faith—needs to be rooted in something solid. By staying grounded in Scripture, we can navigate these complex issues and hopefully uncover what's really going on beneath the surface.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CERN Section */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-3xl font-serif text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CERN: Where Science Meets Ancient Mysteries
              </CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground space-y-6">
              <p>
                As I get into the world of CERN and its groundbreaking experiments in particle physics, I can't help but notice the striking parallels between its scientific pursuits and ancient spiritual practices. CERN's mission, while publicly framed as a quest to understand the building blocks of the universe, seems to carry symbolic and esoteric undertones that go beyond technology and research. From the prominent statue of Shiva at its headquarters to the circular design of the Large Hadron Collider resembling ancient mandalas, there are layers of meaning embedded in CERN's work that suggest a deeper connection to the occult and spiritual realms. By exploring these symbolic connections, we can begin to uncover how CERN's quest for knowledge might also be a quest for something much more profound—perhaps even touching on the same cosmic forces revered by ancient civilizations.
              </p>
              
              <p>
                As with NASA, CERN's scientific mission appears to extend beyond the realms of pure technology and research. The European Organization for Nuclear Research (CERN), renowned for its Large Hadron Collider (LHC) and groundbreaking discoveries in particle physics, has long been a focal point for both scientific curiosity and deeper esoteric speculation. Much like NASA's space missions, CERN's research in the subatomic world carries with it echoes of ancient traditions and occult symbolism, suggesting that its pursuit of knowledge may also be a pursuit of hidden spiritual truths.
              </p>

              <div className="space-y-8 mt-8">
                {/* Symbolism of Destruction and Creation */}
                <div className="p-6 bg-primary-soft/50 rounded-lg border border-primary/20">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Symbolism of Destruction and Creation
                  </h3>
                  <div className="space-y-4">
                    <p>
                      One of the most striking occult connections at CERN is its prominently displayed statue of the Hindu deity Shiva. In Hindu tradition, Shiva is known as the "Destroyer" or "Transformer," a god who governs both the creation and destruction of worlds. The placement of this statue at CERN—a leading center for particle collision experiments—implies a symbolic connection between the act of destruction in the subatomic world and the cycle of cosmic creation and destruction.
                    </p>
                    <p>
                      The Shiva statue is not just an aesthetic installation; it was a gift from the Indian government, reflecting the deep symbolic importance of Shiva in both the spiritual and scientific domains. In CERN's context, the image of Shiva dancing within a ring of fire—performing the cosmic dance of Tandava, which symbolizes the eternal cycles of creation and destruction—echoes the activities within the Large Hadron Collider.
                    </p>
                    <p>
                      The alignment between Shiva's dance and CERN's particle experiments points to a deeper philosophical connection, one that resonates with the ancient Hermetic belief that "as above, so below"—that the actions within the smallest particles mirror the forces shaping the universe.
                    </p>
                  </div>
                </div>

                {/* Large Hadron Collider */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Large Hadron Collider (LHC)
                  </h3>
                  <div className="mb-6 flex gap-4">
                    <div className="flex-1">
                      <img 
                        src="/lovable-uploads/024ebae5-63fe-4e63-807b-4b3ba1e2fbb2.png" 
                        alt="CERN logo on blue background" 
                        className="w-full h-32 object-contain rounded-lg bg-blue-100"
                      />
                    </div>
                    <div className="flex-1">
                      <img 
                        src="/lovable-uploads/80d3fffe-17a9-4271-9e2a-d1083cec870e.png" 
                        alt="Large Hadron Collider interior view showing circular design resembling mandala patterns" 
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p>
                      The Large Hadron Collider (LHC) at CERN is the largest machine ever built by humanity, and it holds the record for the highest energy particle collisions ever achieved. Many have likened CERN's ambitious scientific pursuit to the story of the Tower of Babel in Genesis 11:4, where humanity sought to reach the heavens through their combined efforts and knowledge. The LHC, in its quest to uncover the "God particle" (the Higgs boson) and potentially unlock the secrets of the universe, reflects a modern version of this ambition.
                    </p>
                    <p>
                      Visually, the circular structure of the LHC resembles a mandala, an intricate geometric design used in Hindu and Buddhist traditions to represent the universe. Mandalas are more than just symbols—they are spiritual tools used in meditation and rituals to symbolize cosmic order and spiritual enlightenment. The LHC's design, with its vast circular rings, bears an uncanny resemblance to these sacred geometrical structures, suggesting that its purpose might extend beyond science into the realm of spiritual exploration.
                    </p>
                    <p>
                      Mandalas serve as a powerful spiritual tool, connecting practitioners to various deities and divine energies. In Hinduism, they are linked to Vishnu and Shiva, reflecting cosmic order and transformation. In Buddhism, mandalas are associated with the Buddha and Avalokiteshvara, symbolizing enlightenment and compassion. Could it be that the LHC, much like the mandalas, is also a symbol of humanity's desire to not only understand but manipulate the forces of creation and destruction?
                    </p>
                  </div>
                </div>

                {/* Higgs Boson */}
                <div className="p-6 bg-background/60 rounded-lg border border-primary/20">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Higgs Boson: The "God Particle"
                  </h3>
                  <div className="space-y-4">
                    <p>
                      The discovery of the Higgs boson in 2012, often sensationalized as the "God particle," is another instance where CERN's scientific endeavors cross into the realm of the esoteric. While the term "God particle" was coined to signify the importance of this discovery in understanding the structure of matter, its spiritual implications run deeper. In many esoteric traditions, matter is considered a manifestation of divine energy.
                    </p>
                    <p>
                      The pursuit of the Higgs boson becomes more than just a scientific endeavor—it reflects humanity's attempt to understand the fundamental building blocks of reality, the substance from which the universe is shaped. This mirrors the ancient quest of alchemists, who sought the "philosopher's stone," a substance capable of transforming base matter into gold, but more importantly, unlocking the secrets of immortality and divine knowledge.
                    </p>
                  </div>
                </div>

                {/* The 2016 Mock Sacrifice */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    The 2016 "Mock Sacrifice"
                  </h3>
                  <div className="space-y-4">
                    <p>
                      In 2016, a video surfaced showing what appeared to be a mock human sacrifice at CERN, performed in front of the Shiva statue. While CERN officials claimed the video was a prank carried out by staff, the imagery it presented struck a chord with those already inclined to see deeper occult connections in CERN's work. The mock ritual, combined with the symbolism of Shiva's cosmic dance, further fueled speculation that CERN's research might be tapping into or even performing rituals meant to invoke hidden forces.
                    </p>
                    <p>
                      The ritual sacrifice, whether staged or real, eerily mirrors ancient rites where sacrifices were made to appease gods or spirits. While the CERN event was officially dismissed as a prank, the fact that such imagery was used at all suggests that the symbolic and esoteric dimensions of CERN's activities are not far from the surface.
                    </p>
                  </div>
                </div>

                {/* CERN Logo and 666 */}
                <div className="p-6 bg-sacred-soft/50 rounded-lg border border-sacred/20">
                  <h3 className="text-2xl font-serif font-bold text-sacred mb-4">
                    CERN's Logo and Hidden Symbolism
                  </h3>
                  <div className="space-y-4">
                    <p>
                      Much like NASA's logo, which has been compared to the serpent's tongue, CERN's logo has also sparked controversy for its seemingly hidden symbolism. The most striking interpretation is that the intertwined loops in CERN's logo resemble the number 666, often referred to as the "number of the beast" in Christian eschatology.
                    </p>
                    <p>
                      The number 666 has long been associated with deception, rebellion, and the influence of dark forces in biblical texts, particularly in the Book of Revelation. Given that CERN's work delves into the unknown, seeking to unlock the mysteries of the universe, some see the logo as a subtle nod to the agency's engagement with forbidden knowledge or cosmic forces beyond our understanding.
                    </p>
                  </div>
                </div>

                {/* Portals and Other Dimensions */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Portals and Other Dimensions
                  </h3>
                  <div className="space-y-4">
                    <p>
                      CERN's research has long been associated with the idea of opening gateways or portals to other dimensions. Theoretical physicists working at CERN have proposed that the extreme conditions created during particle collisions in the LHC could lead to the discovery of extra dimensions. This possibility has led to widespread speculation about whether CERN might inadvertently—or deliberately—create portals to other realms of existence.
                    </p>
                    <p>
                      In esoteric and occult traditions, opening portals to other dimensions or contacting spiritual entities is a central theme. The fact that CERN's scientific research seems to touch upon similar concepts—albeit from a purely theoretical standpoint—raises intriguing questions about the overlap between cutting-edge physics and ancient occult practices.
                    </p>
                    <p>
                      Could CERN's experiments be modern attempts to do what ancient magicians and mystics tried to achieve—contact with other realms or entities? Are the "other dimensions" that physicists seek to uncover merely a scientific reframing of the same spiritual realms described in ancient texts?
                    </p>
                  </div>
                </div>

                {/* Sacred Geometry and Numerology */}
                <div className="p-6 bg-gradient-peaceful rounded-lg border border-primary/20">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Sacred Geometry and Numerology at CERN
                  </h3>
                  <div className="space-y-4">
                    <p>
                      Just as NASA's missions and facilities often feature sacred geometric alignments and numerological significance, CERN too has its share of symbolic numbers and patterns. One of the key sites associated with CERN's work is the town of Saint-Genis-Pouilly, located near the border of France and Switzerland. In Roman times, this area was known as Apolliacum, a site dedicated to the god Apollo.
                    </p>
                    <p>
                      Furthermore, CERN's Large Hadron Collider is built in a circular shape, which many esoteric traditions associate with the concept of the "ouroboros"—the ancient symbol of a serpent eating its own tail, representing the cycle of creation, destruction, and rebirth. The circular design of the LHC mirrors this ancient symbol of infinity and continuity, suggesting that CERN's work could be seen as part of an eternal process of creation and destruction.
                    </p>
                  </div>
                </div>

                {/* CERN Reflection */}
                <div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Reflection on CERN
                  </h3>
                  <div className="space-y-4">
                    <p>
                      CERN's quest to unlock the mysteries of the universe has captivated the world with its groundbreaking discoveries in particle physics. However, beneath the surface of its scientific achievements, there is a layer of symbolism and esoteric significance that cannot be ignored. From the imposing statue of Shiva to the mandala-like structure of the Large Hadron Collider, CERN's work resonates with themes that transcend the boundaries of science and enter the realm of the spiritual.
                    </p>
                    <p>
                      This convergence of ancient symbolism with modern scientific endeavor raises questions about the true nature of CERN's work. Is it simply the pursuit of knowledge, or does it tap into forces long revered and feared by esoteric traditions? While the scientists and staff at CERN are largely driven by a genuine desire to expand humanity's understanding of the universe, it is possible that some of the knowledge they uncover may come from sources beyond their awareness.
                    </p>
                    <p>
                      Of course, this idea is easily dismissed as conspiracy theory. But even if such practices are happening, the world, by and large, does not seem troubled by them. However, the Bible offers a different perspective. Scripture warns against the pursuit of knowledge through such entities, cautioning that they do not have humanity's best interests at heart.
                    </p>
                    <p>
                      These considerations are crucial when reflecting on the state of our world today. Many blame God for the evil they see in modern times, but if humanity, through its idols and celebrities, intentionally reaches out to these beings for knowledge, fame, money, and inspiration, shouldn't we expect suffering and destruction to follow?
                    </p>
                  </div>
                </div>

                {/* CERN Conclusion */}
                <div className="p-6 bg-gradient-divine rounded-lg text-white">
                  <h3 className="text-2xl font-serif font-bold mb-4">
                    CERN: Final Thoughts
                  </h3>
                  <div className="space-y-4">
                    <p>
                      In conclusion, CERN's incredible scientific achievements seem to suggest that there may be something deeper happening beyond just research and discovery. The passion of the scientists is undeniable, with many genuinely driven to expand humanity's understanding of the universe. However, the symbolism—such as the statue of Shiva and the mandala-like design of the Large Hadron Collider—hints at a potential intersection of science with spiritual or esoteric elements.
                    </p>
                    <p>
                      From my perspective, there's a real concern here, especially when I look at it through a Biblical lens. Scripture warns us about the dangers of seeking knowledge from entities that don't have humanity's best interest at heart. I believe there's a price to pay for that kind of knowledge, whether it's moral corruption or something worse.
                    </p>
                    <p>
                      I get that most people, and probably most scientists at CERN, aren't involved in any of these deeper rituals. But when you consider the possibility that some of these discoveries might be influenced by hidden forces or spiritual entities, it raises important questions. Are we really just chasing knowledge, or is there something else at play here—something that mirrors ancient practices of reaching out to these beings for insight?
                    </p>
                    <p>
                      In the end, I think we have to be cautious. The line between science and the occult isn't as clear as we like to believe. And while I'm amazed by what CERN has accomplished, I can't shake the feeling that this pursuit of knowledge might be leading us down a dangerous path. We have to remember that not all knowledge is good, and some may come at a cost we're not prepared to pay.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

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