
import { FileText, Globe, Plus, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";
import { useRef, useState,useEffect } from "react";
import { uploadResume,getMyResume } from "../../../services/resume.api";
import { getMyPortfolios } from "../../../services/portfolio.api";

function DashboardPage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [portfolioCount, setPortfolioCount] = useState(0);
  const [resumeCount, setResumeCount] = useState(0);

const handleResumeUpload = async (event) => {
  const file = event.target.files[0];

  if (!file) return;

  setUploadMessage("");
  setUploadError("");

  if (file.type !== "application/pdf") {
    setUploadError("Only PDF files are allowed.");
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    setUploadError("File size must not exceed 5 MB.");
    event.target.value = "";
    return;
  }

  const formData = new FormData();
  formData.append("resume", file);

  try {
    setUploading(true);

    const response = await uploadResume(formData);

    setUploadMessage(response.message || "Resume uploaded successfully.");
setResumeCount(1);
  } catch (error) {
    setUploadError(error.message);
  } finally {
    setUploading(false);
    event.target.value = "";
  }
};

useEffect(() => {
  const fetchResume = async () => {
    try {
      await getMyResume();
      setResumeCount(1);
    } catch (error) {
      if (error.message === "Resume not found") {
        setResumeCount(0);
      } else {
        console.error("Failed to fetch resume:", error);
      }
    }
  };

  fetchResume();
}, []);
useEffect(() => {
  const fetchPortfolios = async () => {
    try {
      const response = await getMyPortfolios();
      const portfolios = response.data || [];

      setPortfolioCount(portfolios.length);
    } catch (error) {
      console.error("Failed to fetch portfolios:", error);
    }
  };

  fetchPortfolios();
}, []);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h2 className="text-2xl font-bold text-portlify-text">
          Welcome back, {user.full_name || "User"}!
        </h2>

        <p className="mt-2 text-portlify-muted">
          Let's turn your experience into a professional portfolio.
        </p>
      </section>

      {/* Quick Actions */}
      <section>
        <h3 className="mb-4 text-lg font-semibold text-portlify-text">
          Get Started
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-portlify-border bg-white p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-portlify-cyan">
              <Upload size={23} className="text-portlify-text" />
            </div>

            <h4 className="font-semibold text-portlify-text">
              Upload Your Resume
            </h4>

            <p className="mt-2 text-sm text-portlify-muted">
              Upload your resume and let AI extract your professional details.
            </p>

            <Button
                onClick={() => fileInputRef.current?.click()}
                className="mt-5"
                disabled={uploading}
            >
                <Plus size={17} />
                {uploading ? "Uploading..." : "Upload Resume"}
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              accept="application/pdf"
              onChange={handleResumeUpload}
              className="hidden"
            />
            {uploadMessage && (
                <p className="mt-3 text-sm text-green-600">{uploadMessage}</p>
            )}
            {uploadError && (
                <p className="mt-3 text-sm text-red-500">{uploadError}</p>
            )}
          </div>

          <div className="rounded-2xl border border-portlify-border bg-white p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-portlify-cyan">
              <Globe size={23} className="text-portlify-text" />
            </div>

            <h4 className="font-semibold text-portlify-text">
              Create Your Portfolio
            </h4>

            <p className="mt-2 text-sm text-portlify-muted">
              Turn your professional information into a beautiful portfolio.
            </p>

            <Button
                variant="outline"
                className="mt-5"
                onClick={() => navigate("/dashboard/templates")}
                disabled={!resumeCount}
            >
                <Plus size={17} />
                Create Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <section>
        <h3 className="mb-4 text-lg font-semibold text-portlify-text">
          Overview
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-portlify-border bg-white p-5">
            <div className="flex items-center gap-3">
              <FileText className="text-portlify-muted" size={22} />
              <span className="text-sm text-portlify-muted">
                Uploaded Resumes
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-portlify-text">
                {resumeCount}
            </p>
          </div>

          <div className="rounded-2xl border border-portlify-border bg-white p-5">
            <div className="flex items-center gap-3">
              <Globe className="text-portlify-muted" size={22} />
              <span className="text-sm text-portlify-muted">
                Created Portfolios
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold text-portlify-text">
             {portfolioCount}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
