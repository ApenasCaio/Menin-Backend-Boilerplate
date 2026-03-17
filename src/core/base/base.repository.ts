export interface CrudDelegate<
  TFindUniqueArgs,
  TFindManyArgs,
  TCreateArgs,
  TUpdateArgs,
  TDeleteArgs,
  TModel,
> {
  findUnique(args: TFindUniqueArgs): Promise<TModel | null>;
  findMany(args: TFindManyArgs): Promise<TModel[]>;
  create(args: TCreateArgs): Promise<TModel>;
  update(args: TUpdateArgs): Promise<TModel>;
  delete(args: TDeleteArgs): Promise<TModel>;
}

export abstract class BaseRepository<
  TModel,
  TFindUniqueArgs,
  TFindManyArgs,
  TCreateArgs,
  TUpdateArgs,
  TDeleteArgs,
> {
  constructor(
    protected readonly delegate: CrudDelegate<
      TFindUniqueArgs,
      TFindManyArgs,
      TCreateArgs,
      TUpdateArgs,
      TDeleteArgs,
      TModel
    >,
  ) {}

  findUnique(args: TFindUniqueArgs): Promise<TModel | null> {
    return this.delegate.findUnique(args);
  }

  findMany(args: TFindManyArgs): Promise<TModel[]> {
    return this.delegate.findMany(args);
  }

  create(args: TCreateArgs): Promise<TModel> {
    return this.delegate.create(args);
  }

  update(args: TUpdateArgs): Promise<TModel> {
    return this.delegate.update(args);
  }

  delete(args: TDeleteArgs): Promise<TModel> {
    return this.delegate.delete(args);
  }
}
