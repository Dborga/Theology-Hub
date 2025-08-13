import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PrivacyPolicyPage = () => {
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
                <Shield className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-4xl font-serif font-bold text-foreground">
                Privacy Policy
              </h1>
              <p className="text-xl text-muted-foreground">
                How we collect, use, and protect your information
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
                    <Eye className="w-6 h-6 text-primary" />
                    Overview
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    At Theology Hub, we are committed to protecting your privacy and personal information. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                    when you visit our website and use our services. We believe in transparency and want you 
                    to understand how your data is handled in accordance with applicable privacy laws.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Database className="w-6 h-6 text-primary" />
                    Information We Collect
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Personal Information</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Name and email address when you create an account</li>
                        <li>Profile information you choose to provide</li>
                        <li>Communication preferences and settings</li>
                        <li>Prayer requests and journal entries (stored securely)</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Usage Information</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Pages visited and features used</li>
                        <li>Study plans and notes created</li>
                        <li>Time spent on different sections</li>
                        <li>Device and browser information</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Technical Information</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>IP address and location data</li>
                        <li>Cookies and similar tracking technologies</li>
                        <li>Log files and analytics data</li>
                        <li>Performance and error information</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">How We Use Your Information</h2>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Provide and maintain our theological study services</li>
                    <li>Personalize your study experience and recommendations</li>
                    <li>Send you important updates and notifications</li>
                    <li>Improve our website and develop new features</li>
                    <li>Ensure security and prevent fraud or abuse</li>
                    <li>Comply with legal obligations and protect our rights</li>
                  </ul>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Information Sharing</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>With your explicit consent</li>
                    <li>To comply with legal requirements or court orders</li>
                    <li>To protect our rights, safety, or property</li>
                    <li>With trusted service providers who assist in our operations</li>
                    <li>In connection with a business transfer or merger</li>
                  </ul>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Lock className="w-6 h-6 text-primary" />
                    Data Security
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We implement appropriate technical and organizational measures to protect your personal information:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Encryption of data in transit and at rest</li>
                    <li>Regular security assessments and updates</li>
                    <li>Limited access on a need-to-know basis</li>
                    <li>Secure hosting and backup procedures</li>
                    <li>Regular monitoring for security breaches</li>
                  </ul>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Your Rights and Choices</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You have the following rights regarding your personal information:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Access and review your personal data</li>
                    <li>Correct inaccurate or incomplete information</li>
                    <li>Delete your account and associated data</li>
                    <li>Opt out of marketing communications</li>
                    <li>Request data portability where applicable</li>
                    <li>Object to processing for legitimate interests</li>
                  </ul>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Cookies and Tracking</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use cookies and similar technologies to enhance your experience. You can manage cookie preferences through your browser settings. For more details, please see our Cookie Policy.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Children's Privacy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us immediately.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Changes to This Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the effective date. We encourage you to review this policy periodically.
                  </p>
                </section>

                <Separator />

                <section className="bg-primary-soft/20 p-6 rounded-lg">
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="text-muted-foreground">
                    <p><strong>Email:</strong> privacy@theologyhub.com</p>
                    <p><strong>Address:</strong> Theology Hub Privacy Team</p>
                    <p className="text-sm mt-2">We will respond to your inquiry within 30 days.</p>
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

export default PrivacyPolicyPage;
