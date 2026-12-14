import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="home">
      <h1>Welcome to Coffee Admin</h1>
      <p>
        Coffee Admin is a coffee shop management system. Browse our
        collection of premium coffees from Colombia, Vietnam and Ethiopia,
        search by name or origin, and manage the shop as an administrator.
      </p>
      <p>
        Administrators can add new products, update prices in real-time,
        and delete products. All changes are saved to the database.
      </p>
      <div className="home-buttons">
        <Link to="/products"><button>View Shop</button></Link>
        <Link to="/add-product"><button className="secondary-btn">Go to Admin Portal</button></Link>
      </div>

      <div className="home-features">
        <div><h3>☕ Browse</h3><p>View all coffees with origin and price</p></div>
        <div><h3>🔍 Search</h3><p>Search dynamically by name or origin</p></div>
        <div><h3>✏️ Manage</h3><p>Edit prices and add new products</p></div>
      </div>
    </div>
  );
}

export default HomePage;