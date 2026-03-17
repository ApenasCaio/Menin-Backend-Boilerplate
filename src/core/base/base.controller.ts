export interface CrudService<TCreateDto, TUpdateDto, TResponse, TQuery> {
  create(dto: TCreateDto): Promise<TResponse>;
  update(id: string, dto: TUpdateDto): Promise<TResponse>;
  delete(id: string): Promise<TResponse>;
  findById(id: string): Promise<TResponse>;
  findMany(query: TQuery): Promise<TResponse[]>;
}

export abstract class BaseController<
  TCreateDto,
  TUpdateDto,
  TResponse,
  TQuery,
  TService extends CrudService<TCreateDto, TUpdateDto, TResponse, TQuery>,
> {
  protected constructor(protected readonly service: TService) {}
}
