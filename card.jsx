import React from "react";

function Card({ title, description, category, tags }) {
  return (
    <div style={styles.card}>
      <h2>{title}</h2>
      <p>{description}</p>
      <p><strong>Category:</strong> {category}</p>

      {tags && (
        <div style={styles.tags}>
          {tags.map((tag, i) => (
            <span key={i} style={styles.tag}>{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    width: "260px",
    margin: "10px",
    background: "#fafafa"
  },
  tags: {
    marginTop: "10px",
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  },
  tag: {
    padding: "4px 8px",
    background: "#dedede",
    borderRadius: "4px",
    fontSize: "12px",
  }
};

export default Card;