import { Bakery } from "../../db/schema";
import { CreateBakeryDTO } from "../../modules/bakery/dto/create-bakery.dto";
import { UpdateBakeryDTO } from "../../modules/bakery/dto/update-bakery.dto";

export interface IBakeryRepository {
  getAll(): Promise<Bakery[]>;
  getById(id: string): Promise<Bakery | undefined>;
  create(data: CreateBakeryDTO): Promise<Bakery[]>;
  update(id: string, data: UpdateBakeryDTO): Promise<Bakery>;
  delete(id: string): void;
}

export interface IBakeryService {
  getAll(): Promise<Bakery[]>;
  getById(id: string): Promise<Bakery | undefined>;
  create(data: CreateBakeryDTO): Promise<Bakery[] | null>;
  update(id: string, data: UpdateBakeryDTO): Promise<Bakery> | null;
  delete(id: string): void;
}
