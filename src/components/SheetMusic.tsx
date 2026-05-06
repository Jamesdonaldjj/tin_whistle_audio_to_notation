import { useState } from "react";
import { Note, Scale } from "tonal";

interface SheetMusicProps {
  notes: string[];
}

const DMajorScale = Scale.get("D5 major").notes;
const DMajorFrequencies = DMajorScale.map((n) => Note.freq(n));
DMajorFrequencies.push(Note.freq("D6")); // Add the high D to the frequencies list
console.log("Accepted frequencies for D major scale:", DMajorFrequencies);

export default function SheetMusic({ notes }: SheetMusicProps) {
  const isNoteInScale = (note: string) => {
    const frequency = Note.freq(note);
    return DMajorFrequencies.includes(frequency);
  };

  const [timeSignature, setTimeSignature] = useState<string>("4/4");
  const [BPM, setBPM] = useState<number>(90);

  return (
    <section className="SheetMusic">
      <header className="flex flex-row items-start gap-2 mb-4 justify-between">
        <h2 className="text-xl font-bold underline">Sheet Music</h2>
        <div className="flex flex-row gap-1">
          <span className="ml-4">
            <small>Key: Dmaj</small>
          </span>
          <span className="ml-4">
            <small>Time:</small>
            <select
              className="border ml-3 border-gray-300 rounded-md px-2 py-1"
              value={timeSignature}
              onChange={(e) => setTimeSignature(e.target.value)}
            >
              <option value="4/4">4/4</option>
              <option value="3/4">3/4</option>
              <option value="6/8">6/8</option>
            </select>
          </span>
          <span className="ml-4">
            <small>Tempo: </small>
            <input
              className="border ml-3 border-gray-300 rounded-md px-2 py-1 w-20"
              type="number"
              value={BPM}
              min="0"
              max="300"
              onChange={(e) => setBPM(Number(e.target.value))}
            />
          </span>
        </div>
      </header>
      <div className="flex flex-row gap-2 mb-4">
        <div className="w-12 h-48 border-l-2 border-gray-300 relative">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-gray-300"
              style={{ top: `${20 * (i + 1)}%` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
