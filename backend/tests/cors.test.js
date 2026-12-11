import request from "supertest";
import app from "../app.js";

describe("CORS configuration", () => {
    test("allows local Vite preflight requests with credentials", async () => {
        const response = await request(app)
            .options("/api/students/register")
            .set("Origin", "http://localhost:5173")
            .set("Access-Control-Request-Method", "POST")
            .set("Access-Control-Request-Headers", "content-type");

        expect(response.statusCode).toBe(204);
        expect(response.headers["access-control-allow-origin"]).toBe(
            "http://localhost:5173",
        );
        expect(response.headers["access-control-allow-credentials"]).toBe("true");
    });

    test("does not grant access to an unconfigured origin", async () => {
        const response = await request(app)
            .get("/health")
            .set("Origin", "https://untrusted.example");

        expect(response.headers["access-control-allow-origin"]).toBeUndefined();
    });
});
