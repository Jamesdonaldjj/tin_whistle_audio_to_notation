import { useState } from "react";

export default function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <section className="AudioRecorder">
      <header>
        <h2 className="text-xl font-bold underline">Audio Recorder</h2>
        <p>
          Use this App to display what you play on a D irish tin whistle on
          sheet music
        </p>
      </header>
      <div className="Recorder">
        <button
          className=" border-2 border-gray-300 rounded-md px-4 py-2 bg-white text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          onClick={() => setIsRecording(!isRecording)}
        >
          {isRecording ? "Stop Recording" : "Start Recording"}
        </button>
      </div>
    </section>
  );
}
