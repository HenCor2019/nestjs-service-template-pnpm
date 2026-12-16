export interface UserPrimitives {
  id: string;
  name: string;
}

export class User {
  constructor(
    readonly id: string,
    readonly name: string,
  ) {}

  toPrimitives(): UserPrimitives {
    return { id: this.id, name: this.name };
  }
}
