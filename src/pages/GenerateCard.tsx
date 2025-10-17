import { useEffect, useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, ArrowLeft, Download, Lock, Fingerprint, ShieldCheck, Copy } from "lucide-react";
import { toast } from "sonner";
import { QRCodeSVG } from "qrcode.react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import collegeLogo from "@/assets/college-logo.png";

interface IDCardUser {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: "student" | "faculty";
  department: string;
  enrollment_number?: string;
  employee_id?: string;
  date_of_birth: string;
  blood_group: string;
  photo_url: string;
  card_id: string;
  qr_code_data: string;
  chip_id: string;
  biometric_hash: string;
  encrypted_data: string;
  issue_date: string;
  expiry_date: string;
  is_active: boolean;
}

const GenerateCard = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<IDCardUser | null>(null);
  const [loading, setLoading] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    checkAuth();
    fetchUser();
  }, [userId]);

  const checkAuth = async (): Promise<void> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
    }
  };

  const fetchUser = async (): Promise<void> => {
    try {
      const { data, error } = await supabase
        .from("id_card_users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) throw error;
      setUser(data);
    } catch (error: any) {
      toast.error("Failed to fetch user data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async (): Promise<void> => {
    if (!cardRef.current || !user) return;

    toast.info("Generating PDF...");

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [85.6, 53.98], // Standard ID card size
      });

      pdf.addImage(imgData, "PNG", 0, 0, 85.6, 53.98);
      pdf.save(`ID-Card-${user.card_id}.pdf`);
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      toast.error("Failed to generate PDF");
      console.error(error);
    }
  };

  const handleCopyQRData = (): void => {
    if (!user) return;
    navigator.clipboard.writeText(user.qr_code_data);
    toast.success("QR code data copied to clipboard!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Shield className="h-12 w-12 text-primary animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">User not found</p>
          <Link to="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-card">
      <nav className="bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg">ID Card Preview</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleCopyQRData}>
              <Copy className="mr-2 h-4 w-4" />
              Copy QR Data
            </Button>
            <Button variant="secure" onClick={handleExportPDF}>
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
            <Link to="/dashboard">
              <Button variant="ghost">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link to="/verify">
              <Button variant="outline">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Test Verification
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* ID Card */}
          <div className="mb-8 flex justify-center">
            <div
              ref={cardRef}
              className="bg-white shadow-2xl rounded-2xl overflow-hidden"
              style={{ width: "856px", height: "540px" }}
            >
              <div className="h-full relative gradient-primary p-8 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex flex-col gap-2">
                    <img src={collegeLogo} alt="College Logo" className="h-20 w-20 object-contain" />
                    <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">Tamper-Proof</span>
                    </div>
                  </div>
                  <div className="text-right text-white">
                    <h1 className="text-3xl font-bold">University College</h1>
                    <p className="text-lg opacity-90">Smart ID Card</p>
                    <div className="mt-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full inline-block">
                      <p className="text-xs font-semibold uppercase tracking-widest">Secure • Encrypted • Verified</p>
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex gap-8">
                  {/* Photo */}
                  <div className="flex flex-col items-center gap-4">
                    {user.photo_url ? (
                      <img
                        src={user.photo_url}
                        alt={user.full_name}
                        className="w-48 h-56 object-cover rounded-xl border-4 border-white shadow-lg"
                      />
                    ) : (
                      <div className="w-48 h-56 bg-white/20 rounded-xl border-4 border-white shadow-lg flex items-center justify-center">
                        <span className="text-white text-4xl">
                          {user.full_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="bg-white/95 rounded-lg p-3 flex items-center justify-center shadow-lg">
                      <QRCodeSVG value={user.qr_code_data} size={140} level="H" />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 text-white space-y-3">
                    <div>
                      <p className="text-sm opacity-75 uppercase tracking-wider">Name</p>
                      <p className="text-2xl font-bold">{user.full_name}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm opacity-75 uppercase tracking-wider">Role</p>
                        <p className="text-lg font-semibold capitalize">{user.role}</p>
                      </div>
                      <div>
                        <p className="text-sm opacity-75 uppercase tracking-wider">Department</p>
                        <p className="text-lg font-semibold">{user.department}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {user.role === "student" && user.enrollment_number && (
                        <div>
                          <p className="text-sm opacity-75 uppercase tracking-wider">
                            Enrollment No.
                          </p>
                          <p className="text-lg font-semibold">{user.enrollment_number}</p>
                        </div>
                      )}
                      {user.role === "faculty" && user.employee_id && (
                        <div>
                          <p className="text-sm opacity-75 uppercase tracking-wider">Employee ID</p>
                          <p className="text-lg font-semibold">{user.employee_id}</p>
                        </div>
                      )}
                      {user.blood_group && (
                        <div>
                          <p className="text-sm opacity-75 uppercase tracking-wider">Blood Group</p>
                          <p className="text-lg font-semibold">{user.blood_group}</p>
                        </div>
                      )}
                    </div>

                    <div>
                      <p className="text-sm opacity-75 uppercase tracking-wider">Card ID</p>
                      <p className="text-lg font-mono font-semibold">{user.card_id}</p>
                    </div>

                    <div>
                      <p className="text-sm opacity-75 uppercase tracking-wider">Valid Until</p>
                      <p className="text-lg font-semibold">
                        {new Date(user.expiry_date).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="pt-4 flex gap-2">
                      <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                        <Lock className="h-4 w-4" />
                        <span className="text-xs font-medium">AES-256</span>
                      </div>
                      <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                        <Fingerprint className="h-4 w-4" />
                        <span className="text-xs font-medium">Biometric</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="text-center text-white text-sm opacity-75 mt-4">
                  <p>This card is property of University College and must be surrendered on demand</p>
                </div>
              </div>
            </div>
          </div>

          {/* Security Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Encryption Details
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Chip ID</p>
                  <p className="font-mono text-xs bg-muted p-2 rounded mt-1 break-all">
                    {user.chip_id}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Biometric Hash</p>
                  <p className="font-mono text-xs bg-muted p-2 rounded mt-1 break-all">
                    {user.biometric_hash}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Encrypted Data Signature</p>
                  <p className="font-mono text-xs bg-muted p-2 rounded mt-1 break-all">
                    {user.encrypted_data.substring(0, 100)}...
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-card">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Fingerprint className="h-5 w-5 text-primary" />
                Card Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Issue Date</span>
                  <span className="font-medium">
                    {new Date(user.issue_date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expiry Date</span>
                  <span className="font-medium">
                    {new Date(user.expiry_date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.is_active
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Encryption Method</span>
                  <span className="font-medium">AES-256</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Security Level</span>
                  <span className="font-medium text-primary">Maximum</span>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="font-semibold">Tamper-Proof Technology</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    This ID card uses military-grade encryption, biometric verification, and blockchain-style hashing to prevent unauthorized modifications or duplication.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateCard;
