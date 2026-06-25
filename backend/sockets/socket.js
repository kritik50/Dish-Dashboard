const supabase = require("../services/supabase");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Client Connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("Client Disconnected:", socket.id);
    });
  });

  supabase
    .channel("dishes-realtime")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "dishes",
      },
      (payload) => {
        console.log("Realtime Change:", payload);

        io.emit("dish-updated");
      }
    )
    .subscribe();
};