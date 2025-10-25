function Hero({ setCurrentPage }) {
  return (
    <section className="hero">
      <h2>Bring Nature Into Your Home</h2>
      <p>Fresh indoor plants ready to brighten your days.</p>
      <button onClick={() => setCurrentPage("shop")}>Shop Plants</button>
    </section>
  );
}
export default Hero;
