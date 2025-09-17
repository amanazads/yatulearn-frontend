import React, { useState } from "react";
import "./notes.css";

const Notes = () => {
  const [search, setSearch] = useState("");

  // Notes data: structured by branch → subjects
  const notesData = {
    "Computer Science and Engineering (CSE)": [
      {
        name: "Let Us C",
        link: "https://drive.google.com/file/d/14VgdwJcQRGps0ZYkAg-KvFJUf-1I4zMV/view?usp=drive_link",
      },
      {
        name: "C++ Programming",
        link: "https://drive.google.com/file/d/1Rzu1PThqq_8WcPiwRYwWebqexVsQJkfN/view?usp=drive_link",
      },
      {
        name: "Intro to Computers",
        link: "https://drive.google.com/file/d/1YCN5sunMPeO4kA1j5Y07Ieo48nEpdeJK/view?usp=drive_link",
      },
      {
        name: "Software Engineering",
        link: "https://drive.google.com/file/d/18h-YOcpydDsWYo6UyvXH1mQi6uh61ZHn/view?usp=drive_link",
      },
    ],
    "Electronics Engineering (ECE)": [
      {
        name: "Digital Electronics",
        link: "https://drive.google.com/file/d/xyz/view",
      },
      {
        name: "Microprocessors",
        link: "https://drive.google.com/file/d/xyz/view",
      },
    ],
    "Mechanical Engineering (ME)": [
      {
        name: "Thermodynamics",
        link: "https://drive.google.com/file/d/xyz/view",
      },
      {
        name: "Fluid Mechanics",
        link: "https://drive.google.com/file/d/xyz/view",
      },
    ],
  };

  // Filter notes based on search query
  const filterNotes = (branchNotes) =>
    branchNotes.filter((note) =>
      note.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="notes-container">
      <h1 className="title">📚 Notes Hub</h1>

      {/* Search bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="body-container">
        <section className="category">
          <h2>Branch-Wise Notes</h2>

          {/* Render notes dynamically */}
          {Object.entries(notesData).map(([branch, branchNotes], i) => {
            const filtered = filterNotes(branchNotes);
            return (
              <div className="topic" key={i}>
                <button className="collapsible">{branch}</button>
                <div className="content">
                  {filtered.length > 0 ? (
                    <ul>
                      {filtered.map((note, index) => (
                        <li className="note" key={index}>
                          <a
                            href={note.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {note.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="no-results">⚠️ No notes found.</p>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default Notes;
