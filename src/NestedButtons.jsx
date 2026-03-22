export default function NestedButtons() {

  // Outer click handler
  function handleOuterClick() {
    alert("Outer container clicked");
  }

  // Inner click handler (STOPS propagation)
  function handleInnerClick(e) {
    e.stopPropagation();
    alert("Inner button clicked");
  }

  return (
    <div
      onClick={handleOuterClick}
      style={{
        padding: "50px",
        backgroundColor: "#ddd",
        textAlign: "center",
        borderRadius: "10px"
      }}
    >
      <h2>Outer Container</h2>

      <button
        onClick={handleInnerClick}
        style={{
          padding: "10px 20px",
          background: "#111",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Inner Button
      </button>

    </div>
  );
}