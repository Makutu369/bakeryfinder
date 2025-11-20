import { Bakery } from "../../db/schema";
import { IBakeryService } from "./types";
import { IBakeryRepository } from "./types";
import { CreateBakeryDTO } from "./dto/create-bakery.dto";
import { UpdateBakeryDTO } from "./dto/update-bakery.dto";

export class BakerySerivce implements IBakeryService {
  constructor(private queries: IBakeryRepository) {}

  delete(id: string): void {}
  async create(data: CreateBakeryDTO): Promise<Bakery[]> {
    return await this.queries.create(data);
  }

  async getAll(): Promise<Bakery[]> {
    return await this.queries.getAll();
  }

  async getById(id: string): Promise<Bakery | undefined> {
    const result = await this.queries.getById(id);
    if (!result) return;
    return result;
  }

  update(id: string, data: UpdateBakeryDTO): Promise<Bakery> | null {
    //to be implemented
    return null;
  }
}
