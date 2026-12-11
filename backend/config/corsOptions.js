import "dotenv/config";

const configuredOrigins = (process.env.CLIENT_URL ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

const allowedOrigins = [
    ...new Set([
        ...configuredOrigins,
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]),
];

const corsOptions = {
    origin: allowedOrigins,
    credentials: true,
};

export default corsOptions;
