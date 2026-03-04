export interface IBaseRepository<T> {
  create(data: any): Promise<T>;
  findUnique(where: any): Promise<T | null>;
  findFirst(where: any): Promise<T | null>;
  findMany(params?: {
    skip?: number;
    take?: number;
    cursor?: any;
    where?: any;
    orderBy?: any;
  }): Promise<T[]>;
  update(where: any, data: any): Promise<T>;
  delete(where: any): Promise<T>;
  count(where?: any): Promise<number>;
}
