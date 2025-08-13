import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Scale, AlertTriangle, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TermsOfServicePage = () => {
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
                <Scale className="w-12 h-12 text-primary" />
              </div>
              <h1 className="text-4xl font-serif font-bold text-foreground">
                Terms of Service
              </h1>
              <p className="text-xl text-muted-foreground">
                Agreement governing your use of Theology Hub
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
                    <FileText className="w-6 h-6 text-primary" />
                    Agreement Overview
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms of Service ("Terms") govern your use of the Theology Hub website and services 
                    ("Service") operated by Theology Hub ("us", "we", or "our"). By accessing or using our Service, 
                    you agree to be bound by these Terms. If you disagree with any part of these terms, 
                    then you may not access the Service.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Acceptance of Terms</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    By creating an account or using any part of our Service, you acknowledge that you have read, 
                    understood, and agree to be bound by these Terms and our Privacy Policy. These Terms apply 
                    to all visitors, users, and others who access or use the Service.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Description of Service</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Theology Hub provides digital resources for theological study, including but not limited to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Scripture exploration and study tools</li>
                    <li>Prayer journals and spiritual reflection resources</li>
                    <li>Study plans and note-taking capabilities</li>
                    <li>Educational content on theology and world religions</li>
                    <li>Community features for faith-based discussions</li>
                  </ul>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Users className="w-6 h-6 text-primary" />
                    User Accounts and Responsibilities
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Account Creation</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>You must be at least 13 years old to create an account</li>
                        <li>You must provide accurate and complete information</li>
                        <li>You are responsible for maintaining account security</li>
                        <li>One person or entity may maintain only one account</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">User Conduct</h3>
                      <p className="text-muted-foreground leading-relaxed mb-2">You agree not to:</p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Use the Service for any unlawful purpose</li>
                        <li>Post offensive, harassing, or discriminatory content</li>
                        <li>Attempt to gain unauthorized access to our systems</li>
                        <li>Interfere with or disrupt the Service</li>
                        <li>Share your account credentials with others</li>
                        <li>Upload malicious code or engage in spam activities</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Content and Intellectual Property</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Our Content</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        The Service and its original content, features, and functionality are owned by Theology Hub 
                        and are protected by international copyright, trademark, patent, trade secret, and other 
                        intellectual property laws.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">User-Generated Content</h3>
                      <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        <li>You retain ownership of content you create and submit</li>
                        <li>You grant us a license to use, modify, and display your content</li>
                        <li>You are responsible for ensuring you have rights to submit content</li>
                        <li>We may remove content that violates these Terms</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Third-Party Content</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Religious texts and scholarly works are used in accordance with fair use provisions 
                        and public domain status. We respect copyright and will respond to valid DMCA notices.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Privacy and Data Protection</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Your privacy is important to us. Please review our Privacy Policy, which also governs your 
                    use of the Service, to understand our practices regarding the collection and use of your information.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Termination</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may terminate or suspend your account and access to the Service immediately, without prior 
                    notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You may also delete your account at any time through your account settings or by contacting us directly.
                  </p>
                </section>

                <Separator />

                <section className="bg-amber-50 border border-amber-200 p-6 rounded-lg">
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                    Disclaimers and Limitations
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Service Availability</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        The Service is provided "as is" and "as available." We do not guarantee uninterrupted 
                        or error-free service and may modify or discontinue features at any time.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Theological Content</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Our content is for educational and spiritual growth purposes. We do not provide professional 
                        religious counseling or claim to represent any specific denomination's official doctrine.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Limitation of Liability</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        In no event shall Theology Hub be liable for any indirect, incidental, special, 
                        consequential, or punitive damages resulting from your use of the Service.
                      </p>
                    </div>
                  </div>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Indemnification</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    You agree to defend, indemnify, and hold harmless Theology Hub and its affiliates from any 
                    claims, damages, costs, and expenses arising from your use of the Service or violation of these Terms.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Governing Law</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    These Terms shall be governed by and construed in accordance with the laws of the jurisdiction 
                    in which Theology Hub operates, without regard to conflict of law provisions.
                  </p>
                </section>

                <Separator />

                <section>
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these Terms at any time. We will notify users of significant 
                    changes by email or through the Service. Continued use after changes constitutes acceptance 
                    of the new Terms.
                  </p>
                </section>

                <Separator />

                <section className="bg-primary-soft/20 p-6 rounded-lg">
                  <h2 className="text-2xl font-serif font-semibold text-foreground mb-4">Contact Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="text-muted-foreground">
                    <p><strong>Email:</strong> legal@theologyhub.com</p>
                    <p><strong>Address:</strong> Theology Hub Legal Department</p>
                    <p className="text-sm mt-4">
                      By using our Service, you acknowledge that you have read and understood these Terms 
                      and agree to be bound by them.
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

export default TermsOfServicePage;
