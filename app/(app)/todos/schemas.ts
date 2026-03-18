import { Schema } from "effect";

export class CreateTodoInput extends Schema.Class<CreateTodoInput>("CreateTodoInput")({
  title: Schema.String.pipe(Schema.minLength(1), Schema.maxLength(200)),
}) {}

export class ToggleTodoInput extends Schema.Class<ToggleTodoInput>("ToggleTodoInput")({
  id: Schema.String.pipe(Schema.minLength(1)),
}) {}

export class DeleteTodoInput extends Schema.Class<DeleteTodoInput>("DeleteTodoInput")({
  id: Schema.String.pipe(Schema.minLength(1)),
}) {}
