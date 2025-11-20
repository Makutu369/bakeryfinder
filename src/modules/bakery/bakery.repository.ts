import { db } from "../../db";
import { bakeriesTable, Bakery } from "../../db/schema";
import { IBakeryRepository } from "./types";
import { CreateBakeryDTO } from "./dto/create-bakery.dto";
import { UpdateBakeryDTO } from "./dto/update-bakery.dto";
import { HTTPException } from "hono/http-exception";

export class BakeryRepository implements IBakeryRepository {
  private readonly db = db;

  async create(data: CreateBakeryDTO): Promise<Bakery[]> {
    return db.insert(bakeriesTable).values(data).returning();
  }

  async getAll(): Promise<Bakery[]> {
    return db.query.bakeriesTable.findMany();
  }

  async getById(id: string): Promise<Bakery | undefined> {
    const result = await db.query.bakeriesTable.findFirst({
      where: (bakery, { eq }) => eq(bakery.id, id),
    });
    return result;
  }

  delete(id: string): void {}
  async update(id: string, data: UpdateBakeryDTO): Promise<Bakery> {
    const [result] = await db.insert(bakeriesTable).values(data).returning();
    return result;
  }
}
