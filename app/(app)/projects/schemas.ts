import { Schema } from "effect";

export class CreateProjectInput extends Schema.Class<CreateProjectInput>("CreateProjectInput")({
  name: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(200)),
}) {}
