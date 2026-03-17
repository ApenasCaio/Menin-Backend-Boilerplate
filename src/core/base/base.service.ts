import type { BaseRepository } from './base.repository';

export abstract class BaseService<
  TModel,
  TFindUniqueArgs,
  TFindManyArgs,
  TCreateArgs,
  TUpdateArgs,
  TDeleteArgs,
  TRepository extends BaseRepository<
    TModel,
    TFindUniqueArgs,
    TFindManyArgs,
    TCreateArgs,
    TUpdateArgs,
    TDeleteArgs
  >,
> {
  protected constructor(protected readonly repository: TRepository) {}

  findUnique(args: TFindUniqueArgs): Promise<TModel | null> {
    return this.repository.findUnique(args);
  }

  findMany(args: TFindManyArgs): Promise<TModel[]> {
    return this.repository.findMany(args);
  }

  create(args: TCreateArgs): Promise<TModel> {
    return this.repository.create(args);
  }

  update(args: TUpdateArgs): Promise<TModel> {
    return this.repository.update(args);
  }

  delete(args: TDeleteArgs): Promise<TModel> {
    return this.repository.delete(args);
  }
}
