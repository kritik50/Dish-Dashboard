import { useEffect, useState } from "react";
import axios from "axios";
import DishCard from "../components/DishCard";
import { io } from "socket.io-client";
import "../src/App.css";

const Dashboard = () => {
  const [dishes, setDishes] = useState([]);

  const socket = io("http://localhost:5000");
  const fetchDishes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dishes"); //here,frontend sends an http request to fetch the data of dishes from the dishses table.
      setDishes(res.data);
    } catch (error) {
      console.error("Error fetching dishes:", error);
    }
  };

useEffect(() => {
  fetchDishes();

  socket.on("dish-updated", () => { // here, frontend listens to the event emitted by the backend when a dish is updated..
    console.log("Dish updated");  
    fetchDishes();
  });

  return () => {
    socket.off("dish-updated");
  };
}, []);

  const toggleDish = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/dishes/${id}/toggle`);//here, frontend sends an http patch request to the backend along with the dishID. 
      fetchDishes();                                                    //the backend locates the dish and updates the database and returns a response..
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Dish Dashboard</h1>

      <div className="dish-grid">
        {dishes.map((dish) => (
          <DishCard key={dish.dishId} //here, js map()function is to iterate through the array and dynamically render one dishcard component for each dish..
          dish={dish} 
          onToggle={toggleDish} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
