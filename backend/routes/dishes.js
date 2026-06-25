const express = require("express");
const supabase = require("../services/supabase");

module.exports = (io) => {
  const router = express.Router();

  // GET ALL DISHES
  router.get("/", async (req, res) => {
    try {
      const { data, error } = await supabase
        .from("dishes")
        .select("*")
        .order("dishId");

      if (error) throw error;

      res.json(data);
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  });

  // TOGGLE DISH STATUS
  router.patch("/:id/toggle", async (req, res) => {
    try {
      const dishId = req.params.id;

      const { data: dish, error: fetchError } = await supabase
        .from("dishes")
        .select("*")
        .eq("dishId", dishId)
        .single();

      if (fetchError) throw fetchError;

      const { data, error } = await supabase
        .from("dishes")
        .update({
          isPublished: !dish.isPublished,
        })
        .eq("dishId", dishId)
        .select();

      if (error) throw error;

      io.emit("dish-updated");

      res.json({
        success: true,
        data,
      });
    } catch (err) {
      res.status(500).json({
        message: err.message,
      });
    }
  });

  return router;
};