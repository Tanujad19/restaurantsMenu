import { useEffect, useState } from "react";
import "./App.css";
import chefLogo from "./assets/chef.png";

const foodURL =
  "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json";

function App() {
  const [menu, setMenu] = useState([]);

  //getMenu()
  async function getMenu() {
    try {
      const res = await fetch(foodURL);
      const data = await res.json();
      setMenu(data);
      return data;
    } catch (err) {
      console.error(err);
    }
  }

  //TakeOrder()
  function TakeOrder(menu) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const burgers = menu.filter(
            item => item.name.toLowerCase() === "burger"
          );
          const selected = burgers.sort(() => 0.5 - Math.random()).slice(0, 3);
          resolve({ order: selected });
        } catch (err) {
          reject(err);
        }
      }, 2500);
    });
  }

  //orderPrep()
  function orderPrep() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ order_status: true, paid: false });
      }, 1500);
    });
  }

  //payOrder()
  function payOrder() {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ order_status: true, paid: true });
      }, 1000);
    });
  }

  //thankyouFnc()
  function thankyouFnc() {
    alert("Thank you for eating with us today!");
  }

  //Promise chaining on load
  useEffect(() => {
    async function runRestaurant() {
      try {
        const menuData = await getMenu();
        const order = await TakeOrder(menuData);
        const prep = await orderPrep(order);
        const payment = await payOrder(prep);

        if (payment.paid) {
          thankyouFnc();
        }
      } catch (err) {
        console.error("Error:", err);
      }
    }

    runRestaurant();
  }, []);

  return (
  <div className="app">
   
    <aside className="sidebar">
      
      <img src={chefLogo} alt="chef logo" className="logo" />

      <h3>Your Restaurant Menu</h3>

      <p className="section">Quick Links</p>
      <ul>
        <li>Home</li>
        <li>Your Orders</li>
        <li>Wallet</li>
        <li>Profile</li>
        <li>Logout</li>
      </ul>

      <p className="section">More About Us</p>
      <ul>
        <li>Our Blog</li>
        <li>Upcoming Dishes</li>
        <li>Our Story</li>
        <li>Social Media Links</li>
      </ul>
    </aside>

    
    <main className="main">
     
      <nav className="navbar">
        <input type="text" placeholder="Search food item" />
        <button className="signup">Signup</button>
        <button className="login">Login</button>
      </nav>

      
      <div className="banner">
        <h1>Delicious Food Menu</h1>
      </div>

     
      <h2>Menu</h2>
      <div className="menu-grid">
        {menu.map(item => (
          <div key={item.id} className="card">
            <img src={item.imgSrc} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </main>
  </div>
);
}
export default App;