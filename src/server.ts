import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
});

const teams = [
    { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
    { id: 2, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
    { id: 3, name: "Ferrari", base: "Maranello, Italy" },
    { id: 4, name: "Mercedes", base: "Brackley, United Kingdom" },
    { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
    { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
    { id: 7, name: "Williams", base: "Grove, United Kingdom" },
    { id: 8, name: "Haas", base: "Kannapolis, United States" },
    { id: 9, name: "AlphaTauri", base: "Faenza, Italy" },
    { id: 10, name: "Alfa Romeo", base: "Hinwil, Switzerland" }
]

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Lewis Hamilton", team: "Mercedes" },
    { id: 3, name: "Charles Leclerc", team: "Ferrari" },
    { id: 4, name: "Lando Norris", team: "McLaren" },
    { id: 5, name: "Fernando Alonso", team: "Alpine" },
    { id: 6, name: "Sebastian Vettel", team: "Aston Martin" },
    { id: 7, name: "George Russell", team: "Mercedes" },
    { id: 8, name: "Mick Schumacher", team: "Haas" },
    { id: 9, name: "Pierre Gasly", team: "AlphaTauri" },
    { id: 10, name: "Valtteri Bottas", team: "Alfa Romeo" }
]

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);

    return {teams};
})

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);

    return {drivers};
});

interface DriverParams {
    id: string;
}

server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {
    const id = Number(request.params.id);
    const driver = drivers.find(driver => driver.id === id);
    if (!driver) {
        response.type("application/json").code(404);
        return { error: "Driver not found" };
    }else {
        response.type("application/json").code(200);
        return { driver };
    }
    
});

server.listen({ port: 3333 }, () => {
    console.log("Server init");
});
