import "./App.css";

function App() {
  return (
    <main className="christmas-page">
      <div className="snow" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} style={{ "--i": index }} />
        ))}
      </div>

      <section className="christmas-card">
        <div className="decoration" aria-hidden="true">
          <span className="star">★</span>
          <span className="ball ball-left">●</span>
          <span className="ball ball-right">●</span>
          <span className="tree">🎄</span>
        </div>

        <p className="greeting">Merry Christmas</p>
        <h1>Dương Chí Bá</h1>
        <p className="practice">Đây là bài thực hành đầu tiên</p>
      </section>
    </main>
  );
}

export default App;
