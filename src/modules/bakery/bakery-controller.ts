import { Env, Hono } from "hono";
import { BakerySerivce } from "./bakery-service";
import { BakeryRepository } from "./bakery.repository";
import { zValidator } from "@hono/zod-validator";
import { createBakerySchema } from "./dto/create-bakery.dto";

const bakery = new Hono<{ Bindings: Cloudflare.Env }>();

const repo = new BakeryRepository();
const service = new BakerySerivce(repo);

bakery.get("/", async (c) => {
  const bakeries = await service.getAll();
  return c.json({ success: true, data: bakeries });
});

bakery.get("/:id", async (c) => {
  const id = c.req.param("id");
  const bakery = await service.getById(id);
  return c.json({ success: true, data: bakery });
});

bakery.post("/", zValidator("json", createBakerySchema), async (c) => {
  const data = c.req.valid("json");
  const bakery = await service.create(data);
  return c.json({ success: true, data: bakery }, 201);
});

export default bakery;
