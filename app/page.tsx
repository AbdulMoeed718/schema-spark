"use client";

import { useState } from "react";
import ReactFlow, { Background, Controls, Node, Edge } from "reactflow";
import TableNode from "@/components/TableNode";
import "reactflow/dist/style.css";

// 1. Defined outside the component to prevent re-creation on re-renders
const nodeTypes = {
  tableNode: TableNode,
};

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSchema = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) throw new Error("API Error");

      const data = await res.json();
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
    } catch {
      setError("The AI failed to generate a valid schema. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="p-8 max-w-7xl mx-auto flex flex-col gap-6 h-screen">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">SchemaSpark</h1>
          <p className="text-slate-500">NLP to Database Architecture Visualizer</p>
        </div>
      </header>

      <form onSubmit={generateSchema} className="flex gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A university portal for students, professors, courses, and lab registrations..."
          className="flex-1 border border-slate-300 p-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Describe your database architecture"
          required
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg disabled:bg-slate-400 transition"
          aria-live="polite"
        >
          {isLoading ? "Generating Diagram..." : "Generate Schema"}
        </button>
      </form>

      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex-1 border border-slate-200 rounded-xl overflow-hidden bg-slate-50 shadow-inner min-h-[500px]">
        {nodes.length > 0 ? (
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
            <Background color="#cbd5e1" gap={16} />
            <Controls />
          </ReactFlow>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            Enter a prompt above to generate your interactive schema diagram.
          </div>
        )}
      </div>
    </main>
  );
}