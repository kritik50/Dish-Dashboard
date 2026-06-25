const DishCard = ({ dish, onToggle }) => {
  return (
    <div className="dish-card">
      <img
        src={dish.imageUrl}
        alt={dish.dishName}
      />

      <h3>{dish.dishName}</h3>

      <p>
        Status:
        {" "}
        {dish.isPublished ? "Published" : "Unpublished"}
      </p>

      <button onClick={() => onToggle(dish.dishId)}>
        Toggle Status
      </button>
    </div>
  );
};

export default DishCard;