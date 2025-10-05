import { useState } from "react";

function ShortenedLink({ longUrl, shortUrl }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {/* Shortened URL Card */}
      <div className="p-6 bg-green-100 rounded-lg shadow-md">
        <h4 className="font-semibold text-gray-700 mb-2 text-xl">
          Shortened URL:
        </h4>
        <span
          onClick={handleCopy}
          className="text-4xl text-green-700 font-medium break-words cursor-pointer"
          title="Click to copy">
          {shortUrl}
        </span>
        <div className="mt-2 text-sm text-gray-500">
          {copied ? "Copied!" : "Click the link to copy"}
        </div>
      </div>

      {/* Original URL Card */}
      <div className="p-4 bg-blue-100 rounded-lg shadow-md">
        <h4 className="font-semibold text-gray-700 mb-2">Original URL:</h4>
        <a
          href={longUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline break-words text-lg">
          {longUrl}
        </a>
      </div>
    </div>
  );
}

export default ShortenedLink;
