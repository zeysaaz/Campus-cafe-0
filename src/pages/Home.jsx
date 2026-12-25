import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      <h1>Welcome to Campus Café ☕</h1>

      <p>
        Order your favorite food and drinks
        before you arrive.
      </p>

      <p>
        Fresh Food | Delicious Drinks | Fast Service
      </p>

      <button
        onClick={() => navigate("/menu")}
      >
        Order Now
      </button>

    </div>
  );
}

export default Home;