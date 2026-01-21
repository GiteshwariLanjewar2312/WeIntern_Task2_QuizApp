function LanguageSelect({ setLanguage }) {
  return (
    <div className="card">
      <h2>Select Language</h2>
      <button onClick={() => setLanguage("HTML")}>HTML</button>
      <button onClick={() => setLanguage("Java")}>Java</button>
      <button onClick={() => setLanguage("Python")}>Python</button>
    </div>
  );
}

export default LanguageSelect;
