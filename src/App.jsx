import { useState } from "react";

export default function App() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(null);

  const generateContent = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        "https://y0mnaa.app.n8n.cloud/webhook-test/generate-content",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
          }),
        },
      );

      if (!res.ok) throw new Error("Failed to generate content");

      const data = await res.json();
      setResult(data[0]);
    } catch (error) {
      setError(error.message || "Something went wrong");
      console.error(error);
    }

    setLoading(false);
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") generateContent();
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-120px] left-[-100px] w-[500px] h-[500px] bg-pink-500 rounded-full blur-[140px] opacity-30 animate-pulse"></div>

        <div className="absolute bottom-[-150px] right-[-120px] w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[140px] opacity-30 animate-pulse"></div>

        <div className="absolute top-[40%] left-[40%] w-[300px] h-[300px] bg-purple-500 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto">
          {/* HERO */}
          <div className="text-center mb-14 pt-10">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>

              <span className="text-sm font-medium text-slate-200">
                AI Powered Content Generator
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-tight mb-5">
              <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Social Media
              </span>

              <br />

              <span className="text-white">Agent</span>
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-8">
              Generate viral LinkedIn posts, Instagram captions & trending
              hashtags in seconds with AI ✨
            </p>
          </div>

          {/* INPUT SECTION */}
          <div className="relative mb-10">
            {/* Glow Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-[32px] blur-xl opacity-40"></div>

            <div className="relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 shadow-2xl">
              <label className="block text-xl font-semibold mb-5 text-white">
                🚀 Enter Your Topic
              </label>

              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="e.g. AI Marketing, Fitness Tips, Startup Growth..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="w-full bg-[#0f172a]/70 border border-white/10 rounded-2xl px-6 py-5 text-white text-lg outline-none focus:ring-4 focus:ring-pink-500/30 focus:border-pink-400 transition-all placeholder:text-slate-500"
                  />

                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/10 to-cyan-500/10 opacity-0 focus-within:opacity-100 pointer-events-none transition"></div>
                </div>

                <button
                  onClick={generateContent}
                  disabled={loading || !topic.trim()}
                  className="group relative overflow-hidden rounded-2xl px-10 py-5 font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  {/* Animated Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"></div>

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[length:200%_200%] animate-gradient bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500"></div>

                  <span className="relative z-10 flex items-center gap-2">
                    {loading ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        Generating...
                      </>
                    ) : (
                      <>✨ Generate Content</>
                    )}
                  </span>
                </button>
              </div>

              <div className="flex justify-between items-center mt-5">
                <p className="text-slate-400 text-sm">
                  {topic.length} characters
                </p>

                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs border border-pink-500/20">
                    Instagram
                  </span>

                  <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs border border-cyan-500/20">
                    LinkedIn
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-8 bg-red-500/10 border border-red-500/20 text-red-300 p-5 rounded-2xl backdrop-blur-xl">
              ⚠️ {error}
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 animate-pulse"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10"></div>

                    <div className="flex-1">
                      <div className="h-5 rounded bg-white/10 w-32 mb-2"></div>
                      <div className="h-4 rounded bg-white/10 w-20"></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="h-4 rounded bg-white/10"></div>
                    <div className="h-4 rounded bg-white/10 w-5/6"></div>
                    <div className="h-4 rounded bg-white/10 w-4/6"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* RESULTS */}
          {result && !loading && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid md:grid-cols-2 gap-6">
                {/* LINKEDIN */}
                <div className="group relative">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 blur-xl opacity-30 group-hover:opacity-50 transition"></div>

                  <div className="relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-7 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full"></div>

                    <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-xl shadow-lg">
                          in
                        </div>

                        <div>
                          <h2 className="text-2xl font-bold">LinkedIn Post</h2>

                          <p className="text-slate-300 text-sm">
                            Professional Tone
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          copyToClipboard(result.linkedin, "linkedin")
                        }
                        className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition"
                      >
                        {copied === "linkedin" ? "✓" : "📋"}
                      </button>
                    </div>

                    <p className="text-slate-100 leading-8 whitespace-pre-line relative z-10">
                      {result.linkedin}
                    </p>
                  </div>
                </div>

                {/* INSTAGRAM */}
                <div className="group relative">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 blur-xl opacity-30 group-hover:opacity-50 transition"></div>

                  <div className="relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-7 overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/20 blur-3xl rounded-full"></div>

                    <div className="flex items-center justify-between mb-6 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 flex items-center justify-center font-bold text-lg shadow-lg">
                          IG
                        </div>

                        <div>
                          <h2 className="text-2xl font-bold">
                            Instagram Caption
                          </h2>

                          <p className="text-slate-300 text-sm">
                            Casual & Engaging
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          copyToClipboard(result.instagram, "instagram")
                        }
                        className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition"
                      >
                        {copied === "instagram" ? "✓" : "📋"}
                      </button>
                    </div>

                    <p className="text-slate-100 leading-8 whitespace-pre-line relative z-10">
                      {result.instagram}
                    </p>
                  </div>
                </div>
              </div>

              {/* HASHTAGS */}
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 blur-xl opacity-30"></div>

                <div className="relative bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-3xl font-black">
                        🔥 Trending Hashtags
                      </h2>

                      <p className="text-slate-300 text-sm mt-1">
                        Click any hashtag to copy
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        copyToClipboard(
                          result.hashtags?.join(" ") || "",
                          "hashtags",
                        )
                      }
                      className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition"
                    >
                      {copied === "hashtags" ? "✓" : "📋"}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {result.hashtags?.map((tag, index) => (
                      <button
                        key={index}
                        onClick={() =>
                          copyToClipboard(`#${tag}`, `tag-${index}`)
                        }
                        className="group relative overflow-hidden px-5 py-3 rounded-2xl font-medium text-sm transition-all hover:scale-105"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-90"></div>

                        <div className="absolute inset-[1px] rounded-2xl bg-[#0f172a]"></div>

                        <span className="relative z-10 bg-gradient-to-r from-pink-300 to-cyan-300 bg-clip-text text-transparent">
                          #{tag}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
