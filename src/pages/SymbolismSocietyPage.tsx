import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CommentSection } from "@/components/CommentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eye, Building2, Users, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SymbolismSocietyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-6 bg-gradient-peaceful">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6 hover:bg-primary-soft"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="w-20 h-20 mx-auto bg-sacred-soft rounded-2xl flex items-center justify-center mb-6">
            <Building2 className="w-10 h-10 text-sacred" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground">
            Symbolism & Society
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hidden meanings in architecture, logos, and cultural symbols
          </p>
          
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Eye className="w-4 h-4" />
              <span>Biblical Perspective</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>Cultural Analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-4 h-4" />
              <span>Spiritual Discernment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Introduction */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-center">Introduction</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                If you have reviewed my other pages on this website, this section serves as a recap to reiterate my previous points. I assert that idolatry impacts both religious and non-religious groups alike. In fact, the only groups seemingly immune to idolatry are those religions that accept it, such as Hinduism and Buddhism. The roots of idolatry are deeply embedded in human nature; even individuals who are explicitly instructed not to create idols often end up creating one. In the modern era, while individuals may no longer produce physical objects for worship, idolatry has transformed. Today, idols are frequently provided by third parties, including Hollywood, sports, politics, and even within various religious contexts.
              </p>
            </CardContent>
          </Card>

          {/* Idolatry: A Struggle for All */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Idolatry: A Struggle for All</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Idolatry, the act of giving ultimate devotion to something other than God, is not just a historical issue confined to Biblical times. It is a profound human tendency that persists in both religious and secular societies today. Whether through overt religious symbols or secular substitutes such as celebrities, material possessions, or even one's own intellect, the human heart often drifts toward idol-making. According to the Bible, this desire is one of the main reasons why God's people struggled to maintain their relationship with Him, repeatedly turning to idols in place of the Creator. But even those within religious communities are not immune to this temptation, and modern entertainment industries are keenly aware of it, providing a plethora of characters and symbols for people to idolize and invest their time, energy, and resources.
              </p>
            </CardContent>
          </Card>

          {/* A Biblical Perspective on Idolatry */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">A Biblical Perspective on Idolatry</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Throughout the Bible, God's people are repeatedly warned against the dangers of idolatry. In the Book of Exodus, after God delivers the Israelites from slavery in Egypt, they quickly turn to the creation of a golden calf (Exodus 32:1-4), an idol meant to symbolize a god they could see and touch. This pattern is repeated throughout Israel's history. According to the Prophet Jeremiah, Israel was described as "stiff-necked" for constantly turning to idols (Jeremiah 19:15). Idolatry, from a Biblical standpoint, is more than just the worship of statues or images; it reflects a heart that has strayed from its devotion to the true God.
              </p>
              <p>
                Even religious people today are not safe from this danger. As highlighted by Jesus in Matthew 23:27, religious leaders and practitioners can fall into a trap of performing their faith outwardly while harboring inner idols—such as the love of praise, power, or wealth. This shows that idolatry isn't confined to "pagan" practices but is an ever-present threat, even among those who claim to follow God.
              </p>
            </CardContent>
          </Card>

          {/* The Modern Form of Idolatry */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Modern Form of Idolatry</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                While most people today may not be crafting golden statues, modern idols are no less pervasive. As mentioned by Jonathan Black in The Secret History of the World, symbols, stories, and characters in today's entertainment industry often serve as secular idols. These figures, whether from film franchises, music, or sports, captivate the imaginations and devotions of millions, mirroring the behavior of ancient idol worshippers. The entertainment industry capitalizes on this natural human desire for worship and belonging, often creating characters or personas that draw people into near-religious adoration.
              </p>
              <p>
                According to a study published in the Journal of Business Research, fan behavior towards modern franchises such as Marvel or DC Comics closely resembles religious devotion, with fans dedicating their time, money, and emotional energy to these fictional universes. This reinforces the argument that idolatry is not just a problem for the religious but for everyone. The entertainment industry may not create physical idols, but it certainly provides modern equivalents in the form of celebrities, movie characters, and symbols that people admire, imitate, and, in some cases, worship.
              </p>
            </CardContent>
          </Card>

          {/* Idolatry of the Self */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Idolatry of the Self</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Another form of idolatry that has become increasingly prevalent in both religious and secular contexts is the idolatry of the self. The rise of self-worship, where individuals place their own desires, intellect, or achievements above all else, is a manifestation of humanity's intrinsic desire to be in control. In a world that often glorifies personal success and autonomy, the individual can become their own god. According to theologian John Calvin, the human heart is "an idol factory," constantly producing idols, often in the form of ourselves and our desires.
              </p>
              <p>
                This self-idolatry is reinforced by materialism and the pursuit of personal achievements, which leads many to invest their time and energy into accumulating wealth, status, or recognition, rather than seeking spiritual fulfillment. The problem here is not the achievements themselves but the misdirected devotion that prioritizes these things above the worship of God.
              </p>
            </CardContent>
          </Card>

          {/* The Spiritual Consequences of Idolatry */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Spiritual Consequences of Idolatry</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                The Bible also makes clear that idol worship is not merely an external act but often invites spiritual forces that further poison the soul. According to 1 Corinthians 10:20, Paul warns that the sacrifices made to idols are actually sacrifices to demons. When individuals, whether religious or not, engage in idol worship—be it a celebrity, a career, or even their own intellect—they unknowingly open themselves up to spiritual influences that can corrupt and lead them away from the true source of life.
              </p>
              <p>
                Historically, many ancient idols represented spiritual entities or deities that were aligned with demonic forces. For instance, the Canaanite god Baal, frequently condemned in the Bible, was associated with fertility rites that involved deep spiritual and moral corruption (1 Kings 18). Just as in ancient times, the idols people create today, whether physical or psychological, often serve as conduits for spiritual forces that enslave rather than liberate.
              </p>
            </CardContent>
          </Card>

          {/* First Conclusion */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Idolatry is not just an ancient problem but a modern one that affects atheists and religious people alike. Whether through the idolization of celebrities, material possessions, or even the self, humans are prone to create idols that replace God in their lives. According to the Bible, this tendency is a significant reason why God's people struggled to remain faithful to Him, and it continues to be a challenge today. The entertainment industry, recognizing this human need for worship, provides new idols in the form of fictional characters and celebrities, leading people to spend their time, energy, and resources on fleeting and often harmful substitutes for true worship.
              </p>
              <p>
                Ultimately, the human heart's desire for devotion cannot be eliminated; it can only be redirected. The question is not whether we will worship, but whom or what we will worship. By understanding the spiritual consequences of idolatry and recognizing its modern forms, we can guard ourselves against the allure of false idols and turn our hearts back to the one true God who created us for a relationship with Him.
              </p>
            </CardContent>
          </Card>

          {/* Atheism Section Header */}
          <div className="text-center py-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Atheism and Modern Idolatry
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Exploring how the rejection of deities doesn't eliminate the human desire to worship
            </p>
          </div>

          {/* Atheism Introduction */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Introduction</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Atheism is often defined as a rejection of belief in gods or deities. It is frequently embraced as a rational stance that prioritizes evidence-based thinking and a rejection of what some might consider superstition. Many atheists adopt this perspective out of a desire to remain logical and free from what they perceive as the irrationality of religion. However, despite this denial of deities, atheists still share a fundamental human characteristic: the innate desire to worship or direct their devotion towards something. This essential need often manifests in behaviors that, though not religious in the conventional sense, are remarkably similar to religious practices.
              </p>
              <p>
                Sociologist Émile Durkheim's theory of collective effervescence explains how shared experiences—especially those involving rituals and symbols—create a sense of unity and euphoria among participants. According to Durkheim, this phenomenon transcends religious contexts, suggesting that humans naturally seek out experiences that evoke a sense of belonging and transcendence, often filling a void previously met by traditional worship. In modern secular society, concerts, sports events, and political rallies have taken on a near-religious role, providing fans with a sense of shared devotion. This psychological need for unity underscores the human drive for worship, even in those who claim to reject deities, as it illustrates an innate longing to belong to something greater than oneself.
              </p>
            </CardContent>
          </Card>

          {/* The Allure of Science and Reason */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Allure of Science and Reason</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                For many atheists, science and reason become primary sources of meaning and purpose. The scientific method, with its emphasis on empirical evidence and logical analysis, offers a framework for understanding the world that is free from what they perceive as the dogmatism of religion. This reliance on science can sometimes evolve into a form of scientism, where scientific explanations are seen as the only valid way of knowing, and other forms of knowledge—such as philosophy, art, or spirituality—are dismissed.
              </p>
              <p>
                This is not to say that science is inherently problematic, but rather that it can become an idol when it is elevated to an unquestionable authority. Philosopher of science Michael Ruse has noted that some atheists treat science with a reverence that mirrors religious faith, complete with its own set of dogmas and sacred texts. This can lead to a form of intellectual idolatry, where the pursuit of knowledge becomes an end in itself, overshadowing other important aspects of human existence.
              </p>
            </CardContent>
          </Card>

          {/* The Cult of Personality in Atheist Communities */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Cult of Personality in Atheist Communities</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Another manifestation of idolatry within atheist communities is the tendency to elevate certain figures to celebrity status. Prominent atheists, such as Richard Dawkins, Christopher Hitchens, and Sam Harris, have gained large followings and are often seen as intellectual heroes. While their contributions to public discourse are undeniable, the uncritical adoration they sometimes receive can resemble the hero worship seen in religious contexts.
              </p>
              <p>
                This phenomenon is not unique to atheism; it is a common human tendency to seek out leaders and role models. However, in the absence of traditional religious figures, these secular icons can become objects of intense devotion. Critics have noted that this can lead to a lack of critical thinking and a reluctance to question the views of these celebrated figures, undermining the very principles of reason and skepticism that atheism purports to uphold.
              </p>
            </CardContent>
          </Card>

          {/* The Idolization of Social Justice */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Idolization of Social Justice</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Many atheists are deeply committed to social justice and view it as a moral imperative. This commitment often stems from a desire to create a more equitable and compassionate world, free from the injustices they see perpetuated by religious institutions. While the pursuit of social justice is a noble goal, it can sometimes become an all-consuming focus that overshadows other important values.
              </p>
              <p>
                Critics have argued that the pursuit of social justice can become a form of moral absolutism, where certain ideologies are treated as unquestionable truths, and dissenting voices are silenced. This can lead to a form of ideological idolatry, where the cause of social justice becomes an end in itself, justifying any means necessary to achieve its goals. This is not to say that social justice is inherently problematic, but rather that it can become an idol when it is elevated to an unquestionable status.
              </p>
            </CardContent>
          </Card>

          {/* Conclusion */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                In conclusion, atheism, while rejecting traditional deities, does not eliminate the human desire to worship or direct devotion towards something. Whether it be science, reason, celebrity figures, or social justice, atheists often find secular substitutes that fulfill the same psychological needs as religious faith. This is not necessarily a negative phenomenon, but it does highlight the importance of self-awareness and critical thinking.
              </p>
              <p>
                By recognizing the potential for idolatry in secular contexts, atheists can guard against the dangers of dogmatism, hero worship, and moral absolutism. The key is to maintain a healthy skepticism and a willingness to question one's own beliefs, even those that are most deeply held. Only then can atheists truly embrace the principles of reason and freedom that they so often champion.
              </p>
            </CardContent>
          </Card>

          {/* US Presidents Section Header */}
          <div className="text-center py-8">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              US Presidents
            </h2>
            <div className="flex justify-center items-center gap-4 mb-6">
              <span className="text-lg">Pythagoras</span>
              <span className="text-lg">Apollo</span>
              <span className="text-lg">George Washington</span>
              <span className="text-lg">Eagle</span>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Examining the hidden spiritual influences and symbolic connections in American political leadership
            </p>
          </div>

          {/* Presidents Introduction */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Politics and Hidden Influences</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Politics often feels like a battlefield where different ideologies and agendas clash, all supposedly working to improve the country. But I find myself questioning the usual belief in how effective and genuine our political systems really are. Even though political parties and leaders present themselves as separate groups dedicated to the nation's progress, I believe there might be hidden forces and influences guiding their actions behind the scenes. This perspective is based on both historical analysis and a biblical viewpoint, which I'll explore throughout this page. By looking at the symbolic and structural aspects of government and society, I aim to uncover deeper connections that suggest a unified power is shaping political narratives and actions.
              </p>
              <p>
                I will also be evaluating this from a Biblical perspective, mainly because of how repeatedly the Bible mentions the gods of the world. Given how our government works, this should be the last place I would expect to find either symbolism or any kind of homage paid to a deity. Generally speaking, temples, symbols, and gods, in my view, are exclusively religious traits, and if one is trying to be non-religious, it's my belief one must avoid such things to stay true to their character. Just like how you can't be a vegetarian and enjoy your occasional steak, that simply contradicts your own personal claims.
              </p>
            </CardContent>
          </Card>

          {/* Founding Fathers */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Founding Fathers</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                The belief that the Founding Fathers of the United States were devout Christians has been a widely held view among many Americans. However, according to various scholarly sources, the reality is more complex. The religious beliefs of the United States' Founding Fathers were varied and intricate. Many of them were members of Freemasonry, a fraternal organization that focuses on moral and ethical growth. However, this involvement doesn't necessarily define their individual faiths. Scholars like David Hackett Fischer, in his book Albion's Seed (1989), point out that Founding Fathers such as George Washington and Benjamin Franklin were influenced by Enlightenment ideals like reason and personal liberty, which shaped their political thoughts. The symbolic and moral emphasis of Freemasonry likely offered a common foundation for these leaders, but their personal beliefs varied widely—from Deism, which suggests a non-interventionist creator, to more conventional Christian teachings. This variety highlights the complex motivations behind the creation of the United States government and its commitment to separating church and state.
              </p>
              <p>
                According to American Freemasonry: Its Revolutionary History and Challenge by Alain de Keghel (2017), many prominent figures in early American history, including George Washington, Benjamin Franklin, and John Hancock, were known Freemasons. The Masonic Order, with its rituals and symbolic teachings, profoundly influenced their worldview. Freemasonry, as outlined in Freemasonry and the Birth of Modern Science by Robert Lomas (2003), is not explicitly Christian; rather, it draws from Enlightenment ideals, mystery religions, and ancient philosophies. Its tenets are designed to promote reason, moral improvement, and the search for truth through allegory and symbol, rather than through traditional Christian dogma.
              </p>
              <p>
                George Washington, perhaps the most iconic of all American figures, was a Freemason from the age of 20. According to George Washington: Master Mason by William L. Fox (2003), Washington's leadership in the Continental Army and his role in the Constitutional Convention were profoundly influenced by his Masonic beliefs. He frequently attended Masonic meetings and wore Masonic regalia during important events, such as the laying of the Capitol's cornerstone.
              </p>
            </CardContent>
          </Card>

          {/* The Deistic Beliefs of the Founders */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Deistic Beliefs of the Founders</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                Deism emerged during the Enlightenment as a rational approach to religion, prioritizing reason and empirical evidence over traditional doctrines. Deists believe in a creator who designed the universe but doesn't interfere with its operations or human affairs. This belief system had a significant impact on many intellectuals and political leaders in the 18th century, fostering ideals like individual liberty, scientific inquiry, and skepticism toward established institutions. During the American Revolution, Deism provided a philosophical basis for advocating a government founded on reason and natural rights instead of divine right or religious authority. This move toward secular governance is reflected in the Constitution's design, which intentionally avoids establishing a state religion and ensures the protection of religious freedom.
              </p>
              <p>
                Many Founding Fathers, while often raised in Christian environments, subscribed to Deism rather than orthodox Christianity. Deism, which is closely aligned with Enlightenment thinking, posits that while God exists and created the world, He does not intervene in human affairs or the natural order. This belief aligns closely with Masonic principles, which emphasize reason and the pursuit of enlightenment over faith-based doctrines.
              </p>
              <p>
                For example, Thomas Jefferson's The Jefferson Bible provides clear evidence of his rejection of core Christian doctrines. Jefferson, in his version of the Bible, removed all references to miracles and the divinity of Jesus, focusing instead on Jesus as a moral teacher. According to Jon Meacham in Thomas Jefferson: The Art of Power (2012), Jefferson was highly critical of the institutional church and its influence on society. He, like many other Founders, saw organized religion as oppressive and antithetical to the freedom they sought to establish in America.
              </p>
              <p>
                Benjamin Franklin's role as a leading intellectual and diplomat was deeply intertwined with his Masonic ties. Franklin, a member of the influential Masonic Lodge of St. John in Philadelphia, often corresponded with European Masons, including those in France and England. According to Benjamin Franklin and Freemasonry in American History by Julius F. Sachse (1906), Franklin viewed Freemasonry as a means to promote Enlightenment values, such as rationalism, tolerance, and social progress. Franklin's Deist beliefs and his support for religious freedom in the Constitution reflect this broader Masonic philosophy, which sought to move away from dogmatic religious systems.
              </p>
            </CardContent>
          </Card>

          {/* George Washington */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">George Washington</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                George Washington, the first U.S. President, was a Freemason and held Deistic beliefs, which significantly influenced his approach to leadership. Washington's Masonic affiliation is well-documented, and he participated actively in Masonic rituals and events throughout his life. His faith in a non-intervening God aligns with Deistic principles, emphasizing reason and natural law over traditional religious dogma.
              </p>
              <p>
                According to Masonic authors like William L. Fox in "George Washington: Master Mason," Washington's Masonic values, such as morality, brotherhood, and civic duty, shaped his leadership style. He often invoked the concept of Providence in his speeches and writings, reflecting a belief in a divine force guiding the nation's destiny. However, he avoided explicitly Christian language, appealing to a broader sense of divine guidance that resonated with people of various religious backgrounds.
              </p>
              <p>
                Washington's Deistic beliefs also influenced his commitment to religious freedom and the separation of church and state. He understood the importance of creating a society where individuals could worship according to their own conscience, without government interference. This commitment is evident in his Farewell Address, where he emphasized the importance of morality and virtue but refrained from endorsing any particular religious doctrine.
              </p>
            </CardContent>
          </Card>

          {/* The Eagle */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">The Eagle</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                The bald eagle, adopted as the national symbol of the United States in 1782, carries a rich tapestry of symbolic meanings that resonate with both ancient and modern interpretations. In ancient cultures, the eagle was often associated with power, courage, and divine authority. It was seen as a messenger of the gods, soaring high above the earthly realm and bridging the gap between the mortal and the divine.
              </p>
              <p>
                According to "An Encyclopedia of Archetypal Symbolism" by Beverly Moon (1991), the eagle symbolizes spiritual vision, enlightenment, and the ability to rise above worldly concerns. Its keen eyesight represents clarity of perception, while its powerful wings signify the capacity to overcome obstacles and achieve great heights. In many Native American traditions, the eagle is revered as a sacred creature, embodying wisdom, healing, and protection.
              </p>
              <p>
                The choice of the bald eagle as the national symbol of the United States reflects these ancient associations, while also incorporating uniquely American values. The eagle's fierce independence, majestic presence, and association with freedom and strength align with the ideals of the new nation. Its image is prominently featured on the Great Seal of the United States, currency, and official documents, serving as a constant reminder of the nation's aspirations and principles.
              </p>
            </CardContent>
          </Card>

          {/* Conclusion */}
          <Card className="divine-card">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none text-foreground">
              <p>
                In conclusion, my journey through these observations has left me with a perspective I can't ignore. While many see our world's governments and leaders as champions of democracy and freedom, I see symbols and agendas that tell a different story—one that connects more to ancient deities and spiritual ideologies than to the will of the people. I don't believe our nations, especially ones like the United States and Israel, are operating solely on secular principles or democratic ideals. The icons, rituals, and alliances they maintain suggest ties to something much deeper, something that aligns with ancient systems of power and control rather than true liberation or godly governance.
              </p>
              <p>
                This isn't a view I've arrived at lightly. I recognize the sensitivity of discussing such matters, especially when it touches on topics like military intervention, political symbols, or national identities. Yet, I feel compelled to share what I see: a world repeating the cycles of history, subtly resurrecting the spirit of empires long past under the guise of progress and unity.
              </p>
              <p>
                The need for leaders and symbols is woven into human nature; we yearn for things to worship and ideals to uphold. But I believe we must be discerning about where we place that trust. As I examine the symbols and alliances shaping our world, I can't help but question if we're not being led toward something other than what we're promised—a unity not of truth and liberty but of ancient, hidden influences that quietly guide the course of nations.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Comments Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <CommentSection 
          pageSlug="symbolism-society" 
          title="Discussion on Symbolism & Society"
        />
      </div>

      <Footer />
    </div>
  );
};

export default SymbolismSocietyPage;
