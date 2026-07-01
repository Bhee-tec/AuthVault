export interface Mapper<PrismaType, DomainType> {
    toDomain(raw: PrismaType): DomainType;
    toDomainList(raws: PrismaType[]): DomainType[];
  }