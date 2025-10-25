import Hero from "../components/Hero";

function Home({ setCurrentPage }) {
  return (
    <div>
      <Hero setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default Home;
