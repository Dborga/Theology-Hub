import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Cookie, Settings, BarChart, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CookiePolicyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Return Home
            </Button>
            
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center">
                <Cookie className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-4xl font-serif font-bold text-foreground">
                Cookie Policy
              </h1>
              <p className="text-xl text-muted-foreground">
                How we use cookies and similar technologies
              </p>
              <p className="text-sm text-muted-foreground">
                Effective Date: August 12, 2025
              </p>
            </div>
          </div>

          <Card className="mb-8">
            <CardContent className="prose prose-slate max-w-none p-8">
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Cookie className="w-6 h-6 text-primary" />
                    What Are Cookies?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Cookies are small text files that are stored on your computer or mobile device when you visit our website. 
                    They help us provide you with a better experience by remembering your preferences, improving site functionality, 
                    and helping us understand how you use our services.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This Cookie Policy explains how Theology Hub uses cookies and similar technologies when you visit 
                    our website or use our services. It explains what these technologies are and why we use them, 
                    as well as your rights to control our use of them.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Types of Cookies We Use</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-green-200 bg-green-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-green-600" />
                        Essential Cookies
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        These cookies are necessary for the website to function properly and cannot be switched off.
                      </p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Authentication and session management</li>
                        <li>Security and fraud prevention</li>
                        <li>Load balancing and site functionality</li>
                        <li>User preference storage</li>
                      </ul>
                    </div>

                    <div className="border border-blue-200 bg-blue-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                        <Settings className="w-5 h-5 text-blue-600" />
                        Functional Cookies
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        These cookies enable enhanced functionality and personalization.
                      </p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Language and region preferences</li>
                        <li>Theme and display settings</li>
                        <li>Study plan customizations</li>
                        <li>Prayer journal preferences</li>
                      </ul>
                    </div>

                    <div className="border border-purple-200 bg-purple-50 p-4 rounded-lg">
                      <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                        <BarChart className="w-5 h-5 text-purple-600" />
                        Analytics Cookies
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        These cookies help us understand how visitors interact with our website.
                      </p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Page views and user behavior</li>
                        <li>Feature usage and engagement</li>
                        <li>Performance monitoring</li>
                        <li>Error tracking and debugging</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Third-Party Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may also use third-party services that set cookies on our behalf to provide specific functionality:
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Authentication Services</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We use Supabase for user authentication, which may set cookies to manage login sessions 
                        and provide secure access to your account.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Analytics Services</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We may use analytics services to understand website usage patterns and improve our services. 
                        These services use cookies to collect anonymous usage statistics.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Content Delivery</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Content delivery networks may set cookies to optimize the loading and delivery of our website content.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Cookie Duration</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Cookies may be stored for different periods depending on their purpose:
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Session Cookies</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        These are temporary cookies that are deleted when you close your browser. 
                        They are used for essential functionality during your visit.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Persistent Cookies</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        These cookies remain on your device for a specified period (typically 30 days to 2 years) 
                        to remember your preferences and provide a better user experience across visits.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section className="bg-primary-soft/20 p-6 rounded-lg">
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Managing Your Cookie Preferences</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Browser Settings</h3>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        Most web browsers allow you to control cookies through their settings. You can:
                      </p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Block all cookies</li>
                        <li>Block only third-party cookies</li>
                        <li>Delete existing cookies</li>
                        <li>Receive notifications before cookies are set</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Impact of Disabling Cookies</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Please note that disabling cookies may impact your ability to use certain features of our website. 
                        Essential cookies are necessary for basic functionality and cannot be disabled without affecting site performance.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Account Settings</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        When logged in, you can manage certain preferences through your account settings, 
                        including notification preferences and data collection options.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Other Tracking Technologies</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    In addition to cookies, we may use other tracking technologies:
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Local Storage</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We may use browser local storage to save your preferences and improve loading times for frequently accessed content.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Web Beacons</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Small transparent images that help us understand email engagement and website usage patterns.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Device Fingerprinting</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We may collect technical information about your device and browser to prevent fraud and ensure security.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Updates to This Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Cookie Policy from time to time to reflect changes in our practices or applicable laws. 
                    We will notify you of any significant changes by posting the updated policy on this page and updating the effective date.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Consent and Legal Basis</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By using our website, you consent to the use of cookies as described in this policy. 
                    For users in the EU/EEA, we rely on your consent for non-essential cookies and legitimate interests 
                    for essential cookies required for website functionality.
                  </p>
                </section>

                <Separator />

                <section className="bg-primary-soft/20 p-6 rounded-lg">
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have any questions about our use of cookies or this Cookie Policy, please contact us:
                  </p>
                  <div className="text-muted-foreground">
                    <p><strong>Email:</strong> privacy@theologyhub.com</p>
                    <p><strong>Subject Line:</strong> Cookie Policy Inquiry</p>
                    <p><strong>Address:</strong> Theology Hub Privacy Team</p>
                    <p className="text-sm mt-4">
                      We are committed to protecting your privacy and will respond to your inquiry promptly.
                    </p>
                  </div>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicyPage;
