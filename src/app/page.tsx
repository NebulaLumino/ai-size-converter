"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Size Converter";
  const accent = "from-teal-500 via-cyan-400 to-blue-400";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Convert clothing sizes. Item: {item}, From: {from_country}, To: {to_country}, Size: {size}. Provide the converted size, note brand variations to watch for, whether sizing runs large or small, and fit tips for this item type.`.replace(/\{\{(item|from_country|to_country|size)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="item">
            <label className="block text-sm font-medium text-gray-300 mb-1">Clothing Item</label>
            <input type="text" value={form["item"] || ""} onChange={e => setForm({...form, "item": e.target.value})}
              placeholder="e.g. dresses, shirts, shoes" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="from_country">
            <label className="block text-sm font-medium text-gray-300 mb-1">From Size System</label>
            <input type="text" value={form["from_country"] || ""} onChange={e => setForm({...form, "from_country": e.target.value})}
              placeholder="e.g. UK, EU, Asian" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="to_country">
            <label className="block text-sm font-medium text-gray-300 mb-1">To Size System</label>
            <input type="text" value={form["to_country"] || ""} onChange={e => setForm({...form, "to_country": e.target.value})}
              placeholder="e.g. US, UK, EU" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="size">
            <label className="block text-sm font-medium text-gray-300 mb-1">Size Number</label>
            <input type="text" value={form["size"] || ""} onChange={e => setForm({...form, "size": e.target.value})}
              placeholder="e.g. 10, 42, M" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
