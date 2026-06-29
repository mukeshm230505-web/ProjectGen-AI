import React from "react";
import { Copy, Check } from "lucide-react";

interface MarkdownProps {
  content: string;
}

export const Markdown: React.FC<MarkdownProps> = ({ content }) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!content) return <p className="text-gray-400 italic">No content available.</p>;

  // A light-weight parser to parse and render styled markdown blocks
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  
  let inCodeBlock = false;
  let codeBlockLines: string[] = [];
  let codeLang = "";
  
  let inTable = false;
  let tableHeaders: string[] = [];
  let tableRows: string[][] = [];

  let inList = false;
  let listItems: string[] = [];
  let listType: "ul" | "ol" = "ul";

  const renderInlineStyles = (text: string): React.ReactNode[] => {
    if (!text) return [];
    
    // Simple inline style regex replacements
    // Support **bold** and `code`
    const parts: React.ReactNode[] = [];
    let currentIndex = 0;
    
    // Simple parsing for bold (**) and code (`)
    const regex = /(\*\*.*?\*\*|`.*?`)/g;
    let match;
    let key = 0;

    while ((match = regex.exec(text)) !== null) {
      const matchIndex = match.index;
      const matchedStr = match[0];

      // Add preceding plain text
      if (matchIndex > currentIndex) {
        parts.push(text.substring(currentIndex, matchIndex));
      }

      if (matchedStr.startsWith("**") && matchedStr.endsWith("**")) {
        parts.push(
          <strong key={key++} className="font-bold text-gray-900 dark:text-white">
            {matchedStr.slice(2, -2)}
          </strong>
        );
      } else if (matchedStr.startsWith("`") && matchedStr.endsWith("`")) {
        parts.push(
          <code key={key++} className="px-1.5 py-0.5 rounded text-xs bg-gray-100 dark:bg-slate-800 text-rose-500 font-mono">
            {matchedStr.slice(1, -1)}
          </code>
        );
      }

      currentIndex = regex.lastIndex;
    }

    if (currentIndex < text.length) {
      parts.push(text.substring(currentIndex));
    }

    return parts.length > 0 ? parts : [text];
  };

  const flushList = (key: number) => {
    if (listItems.length === 0) return;
    elements.push(
      listType === "ul" ? (
        <ul key={`ul-${key}`} className="list-disc pl-6 mb-4 space-y-1 text-gray-700 dark:text-gray-300">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineStyles(item)}</li>
          ))}
        </ul>
      ) : (
        <ol key={`ol-${key}`} className="list-decimal pl-6 mb-4 space-y-1 text-gray-700 dark:text-gray-300">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineStyles(item)}</li>
          ))}
        </ol>
      )
    );
    listItems = [];
    inList = false;
  };

  const flushTable = (key: number) => {
    if (tableHeaders.length === 0 && tableRows.length === 0) return;
    elements.push(
      <div key={`table-wrapper-${key}`} className="overflow-x-auto my-5 rounded-lg border border-gray-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-800 text-sm">
          {tableHeaders.length > 0 && (
            <thead className="bg-gray-50 dark:bg-slate-900">
              <tr>
                {tableHeaders.map((header, idx) => (
                  <th key={idx} className="px-4 py-2.5 text-left font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider text-xs">
                    {renderInlineStyles(header.trim())}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="bg-white dark:bg-slate-950 divide-y divide-gray-150 dark:divide-slate-900">
            {tableRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors">
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx} className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-pre-line align-top">
                    {renderInlineStyles(cell.trim())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableHeaders = [];
    tableRows = [];
    inTable = false;
  };

  const flushCodeBlock = (key: number) => {
    if (codeBlockLines.length === 0) return;
    const codeText = codeBlockLines.join("\n");
    const blockId = `code-${key}`;
    elements.push(
      <div key={blockId} className="relative group my-4 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-850 bg-slate-900 text-slate-100 font-mono text-sm leading-relaxed">
        <div className="flex justify-between items-center px-4 py-1.5 bg-slate-950 text-xs text-slate-400 border-b border-slate-800/60">
          <span>{codeLang || "code"}</span>
          <button
            onClick={() => handleCopy(codeText, blockId)}
            className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-800 transition-colors text-slate-400 hover:text-slate-200"
            title="Copy code"
          >
            {copiedId === blockId ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-xs sm:text-sm">
          <code>{codeText}</code>
        </pre>
      </div>
    );
    codeBlockLines = [];
    codeLang = "";
    inCodeBlock = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Handle Code Blocks
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        // End code block
        flushCodeBlock(i);
      } else {
        // Start code block
        // Flush active lists or tables
        flushList(i);
        flushTable(i);
        inCodeBlock = true;
        codeLang = line.replace("```", "").trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(line);
      continue;
    }

    // Handle Tables
    if (line.trim().startsWith("|")) {
      flushList(i);
      inTable = true;
      const parts = line.split("|").slice(1, -1);
      
      // If separator line (e.g., |---|---|), skip adding as a row
      const isSeparator = parts.every(part => part.trim().startsWith("-") || part.trim() === "");
      if (isSeparator) {
        continue;
      }

      if (tableHeaders.length === 0) {
        tableHeaders = parts;
      } else {
        tableRows.push(parts);
      }
      continue;
    } else if (inTable) {
      flushTable(i);
    }

    // Handle Lists
    const ulMatch = line.match(/^(\s*)[*\-]\s+(.*)$/);
    const olMatch = line.match(/^(\s*)\d+\.\s+(.*)$/);

    if (ulMatch) {
      if (!inList || listType !== "ul") {
        flushList(i);
        inList = true;
        listType = "ul";
      }
      listItems.push(ulMatch[2]);
      continue;
    } else if (olMatch) {
      if (!inList || listType !== "ol") {
        flushList(i);
        inList = true;
        listType = "ol";
      }
      listItems.push(olMatch[2]);
      continue;
    } else if (inList && line.trim() !== "") {
      // Add text to the last item if it doesn't match list patterns but is not empty
      if (listItems.length > 0) {
        listItems[listItems.length - 1] += " " + line.trim();
        continue;
      }
    } else if (inList && line.trim() === "") {
      flushList(i);
    }

    // Handle Headers
    if (line.startsWith("### ")) {
      flushList(i);
      elements.push(
        <h3 key={i} className="text-base font-bold text-gray-900 dark:text-gray-100 mt-5 mb-2 flex items-center">
          {renderInlineStyles(line.replace("### ", ""))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      flushList(i);
      elements.push(
        <h2 key={i} className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-6 mb-3 border-b border-gray-100 dark:border-slate-800 pb-1 flex items-center">
          {renderInlineStyles(line.replace("## ", ""))}
        </h2>
      );
    } else if (line.startsWith("# ")) {
      flushList(i);
      elements.push(
        <h1 key={i} className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-400 dark:to-purple-500 mt-8 mb-4">
          {renderInlineStyles(line.replace("# ", ""))}
        </h1>
      );
    } else {
      // Empty Line or Paragraph
      if (line.trim() === "") {
        continue;
      }
      elements.push(
        <p key={i} className="text-sm md:text-base text-gray-700 dark:text-gray-300 mb-4 leading-relaxed whitespace-pre-line">
          {renderInlineStyles(line)}
        </p>
      );
    }
  }

  // Cleanup active blocks at the end of content
  flushList(lines.length);
  flushTable(lines.length);
  flushCodeBlock(lines.length);

  return <div className="markdown-body space-y-1">{elements}</div>;
};
