import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Shield, ShieldCheck, ShieldAlert, ArrowLeft, ScanLine } from "lucide-react";
import { toast } from "sonner";
import { verifyQRCode } from "@/lib/crypto";

interface VerificationResult {
  isValid: boolean;
  cardData?: {
    full_name: string;
    role: string;
    department: string;
    card_id: string;
    is_active: boolean;
    expiry_date: string;
  };
  error?: string;
}

const VerifyCard = () => {
  const [qrData, setQrData] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleVerify = async () => {
    if (!qrData.trim()) {
      toast.error("Please enter QR code data");
      return;
    }

    setVerifying(true);
    setResult(null);

    try {
      // Step 1: Verify QR code signature
      const isSignatureValid = verifyQRCode(qrData);
      
      if (!isSignatureValid) {
        setResult({
          isValid: false,
          error: "QR code signature is invalid - possible tampering detected"
        });
        setVerifying(false);
        return;
      }

      // Step 2: Parse QR data
      const parsedData = JSON.parse(qrData);
      const { cardId, userId } = parsedData;

      // Step 3: Verify against database
      const { data: cardData, error: dbError } = await supabase
        .from("id_card_users")
        .select("full_name, role, department, card_id, is_active, expiry_date")
        .eq("id", userId)
        .eq("card_id", cardId)
        .single();

      if (dbError || !cardData) {
        setResult({
          isValid: false,
          error: "Card not found in database - unauthorized card"
        });
        setVerifying(false);
        return;
      }

      // Step 4: Check if card is expired
      const isExpired = new Date(cardData.expiry_date) < new Date();
      
      if (isExpired) {
        setResult({
          isValid: false,
          cardData,
          error: "Card has expired"
        });
        setVerifying(false);
        return;
      }

      // Step 5: Check if card is active
      if (!cardData.is_active) {
        setResult({
          isValid: false,
          cardData,
          error: "Card has been deactivated"
        });
        setVerifying(false);
        return;
      }

      // All checks passed
      setResult({
        isValid: true,
        cardData
      });
      toast.success("Card verified successfully!");

    } catch (error: any) {
      setResult({
        isValid: false,
        error: "Invalid QR code format"
      });
      console.error("Verification error:", error);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <nav className="bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg">Card Verification</span>
          </div>
          <Link to="/">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Home
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <ScanLine className="h-5 w-5 text-primary" />
              <span className="font-semibold text-primary">Tamper-Proof Verification System</span>
            </div>
            <h1 className="text-4xl font-bold">Verify ID Card</h1>
            <p className="text-muted-foreground">
              Enter the QR code data to verify card authenticity
            </p>
          </div>

          {/* Input Card */}
          <Card className="p-6 shadow-card">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  QR Code Data
                </label>
                <Input
                  placeholder='Paste QR code data (e.g., {"cardId":"...","chipId":"..."})'
                  value={qrData}
                  onChange={(e) => setQrData(e.target.value)}
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Scan the QR code on the ID card and paste the data here
                </p>
              </div>
              <Button 
                onClick={handleVerify} 
                disabled={verifying}
                className="w-full"
                variant="secure"
              >
                {verifying ? "Verifying..." : "Verify Card"}
              </Button>
            </div>
          </Card>

          {/* Verification Result */}
          {result && (
            <Card className={`p-6 shadow-card border-2 ${
              result.isValid 
                ? "border-green-500 bg-green-50 dark:bg-green-950/20" 
                : "border-red-500 bg-red-50 dark:bg-red-950/20"
            }`}>
              <div className="space-y-4">
                {/* Status Header */}
                <div className="flex items-center gap-3">
                  {result.isValid ? (
                    <div className="h-12 w-12 rounded-full bg-green-500 flex items-center justify-center">
                      <ShieldCheck className="h-7 w-7 text-white" />
                    </div>
                  ) : (
                    <div className="h-12 w-12 rounded-full bg-red-500 flex items-center justify-center">
                      <ShieldAlert className="h-7 w-7 text-white" />
                    </div>
                  )}
                  <div>
                    <h3 className={`text-xl font-bold ${
                      result.isValid ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
                    }`}>
                      {result.isValid ? "AUTHENTIC CARD" : "VERIFICATION FAILED"}
                    </h3>
                    <p className={`text-sm ${
                      result.isValid ? "text-green-600 dark:text-green-500" : "text-red-600 dark:text-red-500"
                    }`}>
                      {result.isValid 
                        ? "This card has passed all security checks" 
                        : result.error || "Card verification failed"
                      }
                    </p>
                  </div>
                </div>

                {/* Card Details */}
                {result.cardData && (
                  <div className="pt-4 border-t space-y-2">
                    <h4 className="font-semibold mb-3">Card Information</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Cardholder</p>
                        <p className="font-medium">{result.cardData.full_name}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Card ID</p>
                        <p className="font-mono text-xs">{result.cardData.card_id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Role</p>
                        <p className="font-medium capitalize">{result.cardData.role}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Department</p>
                        <p className="font-medium">{result.cardData.department}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          result.cardData.is_active 
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}>
                          {result.cardData.is_active ? "Active" : "Inactive"}
                        </span>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Valid Until</p>
                        <p className="font-medium">
                          {new Date(result.cardData.expiry_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Checks */}
                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3">Security Verification</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`h-4 w-4 ${
                        result.isValid ? "text-green-600" : "text-red-600"
                      }`} />
                      <span>QR Code Signature: {result.isValid ? "Valid" : "Invalid"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`h-4 w-4 ${
                        result.cardData ? "text-green-600" : "text-red-600"
                      }`} />
                      <span>Database Match: {result.cardData ? "Verified" : "Not Found"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`h-4 w-4 ${
                        result.isValid ? "text-green-600" : "text-red-600"
                      }`} />
                      <span>Expiry Check: {result.isValid ? "Valid" : "Failed"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* How It Works */}
          <Card className="p-6 shadow-card">
            <h3 className="text-lg font-semibold mb-4">How Verification Works</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex gap-3">
                <span className="font-bold text-primary">1.</span>
                <div>
                  <p className="font-medium text-foreground">Signature Verification</p>
                  <p>Checks the cryptographic signature embedded in the QR code to detect tampering</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-primary">2.</span>
                <div>
                  <p className="font-medium text-foreground">Database Validation</p>
                  <p>Verifies the card exists in our encrypted database with matching identifiers</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-primary">3.</span>
                <div>
                  <p className="font-medium text-foreground">Status Check</p>
                  <p>Confirms the card is active and not expired</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-primary">4.</span>
                <div>
                  <p className="font-medium text-foreground">Result</p>
                  <p>If all checks pass, the card is confirmed authentic and tamper-free</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VerifyCard;
