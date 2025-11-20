import { Env, Hono } from "hono";
import bakery from "./modules/bakery/bakery-controller";

const app = new Hono<{ Bindings: Cloudflare.Env }>();

app.route("/bakery", bakery);

export default app;
