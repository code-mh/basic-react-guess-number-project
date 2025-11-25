import { useState } from "react";
import Result from "./Result";

const secretNum = Math.floor(Math.random() * 10) + 1;

function Content() {
  const [term, setTerm] = useState("");

  return (
    <div className="flex items-center justify-center mt-20">
      <div className="flex flex-col items-start bg-indigo-500 border-md border-white w-fit p-10">
        <label className="text-white text-lg font-bold" htmlFor="input">
          Guess The Number Between 1-10
        </label>

        <input
          className="mt-5 outline-none bg-white text-indigo-500 p-1"
          id="input"
          type="text"
          onChange={(e) => setTerm(e.target.value)}
        />

        <Result secretNum={secretNum} term={term} />
      </div>
    </div>
  );
}

export default Content;
