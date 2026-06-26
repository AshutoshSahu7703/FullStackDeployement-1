import { useState } from "react";
import "./index.css";

export default function CardManager() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [cards, setCards] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const BASE_URL = ""; // <-- apna backend URL yahan dalo

  const validate = () => {
    const errs = {};
    if (!title.trim()) errs.title = "Title dalna zaroori hai";
    if (!description.trim()) errs.description = "Description dalna zaroori hai";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setApiError("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/api/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const newCard = await res.json();
      setCards((prev) => [newCard, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setApiError("Card submit nahi hua. Backend check karo: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setApiError("");
    try {
      const res = await fetch(`${BASE_URL}/api/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setCards((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setApiError("Card delete nahi hua. Backend check karo: " + err.message);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Card Manager</h1>

      <div className="form-card">
        <div className="form-title">✦ Naya card banao</div>

        {apiError && <div className="api-error">{apiError}</div>}

        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter Title"
            maxLength={80}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <p className="error-msg">{errors.title}</p>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Enter Description"
            maxLength={400}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {errors.description && (
            <p className="error-msg">{errors.description}</p>
          )}
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? "Submit ho raha hai..." : "Submit"}
        </button>
      </div>

      <div className="section-header">
        <span className="section-label">Cards</span>
        <span className="count-badge">{cards.length} cards</span>
      </div>

      {cards.length === 0 ? (
        <div className="empty-state">
          <p>Abhi koi card nahi hai.<br />Upar form bhar ke pehla card banao!</p>
        </div>
      ) : (
        <div className="cards-grid">
          {cards.map((card) => (
            <div className="card-item" key={card.id}>
              <div className="card-header">
                <span className="card-title">{card.title}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(card.id)}
                  aria-label="Delete card"
                >
                  🗑
                </button>
              </div>
              <div className="card-divider" />
              <p className="card-desc">{card.description}</p>
              {card.createdAt && (
                <p className="card-meta">
                  {new Date(card.createdAt).toLocaleString("hi-IN")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}