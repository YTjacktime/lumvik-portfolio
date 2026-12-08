"use client";

export default function Home() {
  return (
    <main style={{ position: "fixed", inset: 0, width: "100vw", height: "100dvh", overflow: "hidden", background: "#000" }}>
      <iframe
        src="/index.html"
        title="Laocoön — Bronze and Time"
        style={{ display: "block", width: "100%", height: "100%", border: 0, background: "#000" }}
        allow="fullscreen"
      />
    </main>
  );
}
