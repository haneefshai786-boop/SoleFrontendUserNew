export default function Card({ children }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
      }}
    >
      {children}
    </div>
  );
}
