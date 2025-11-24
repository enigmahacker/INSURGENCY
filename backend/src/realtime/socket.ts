import { Server } from "socket.io";
import http from "http";

const createSocketServer = (server) => {
    const io = new Server(server);

    io.on("connection", (socket) => {
        console.log("New client connected");

        socket.on("disconnect", () => {
            console.log("Client disconnected");
        });

        // Example event for real-time bed availability updates
        socket.on("requestBedUpdates", () => {
            // Emit bed availability data to the client
            const bedData = {
                hospitalId: "123",
                availableBeds: 5,
            };
            socket.emit("bedUpdates", bedData);
        });
    });

    return io;
};

export default createSocketServer;