# Todo lifecycle contract

The NestJS Todo module supports the original PostgreSQL CRUD routes and the
versioned workspace and review routes below. Run `npm run migrate:workspaces`
in `backend` to apply the required schema.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/v1/todos` | List/filter by `completed`, `suggestionStatus`, `workspaceId`, `unassigned`, and pagination |
| `POST` | `/api/v1/todos` | Create a manual Todo |
| `PATCH` | `/api/v1/todos/:todoId` | Edit title, priority, subtasks, or completion |
| `PATCH` | `/api/v1/todos/:todoId/review` | Accept/reject a pending AI suggestion |
| `DELETE` | `/api/v1/todos/:todoId` | Delete the Todo |

## State and review rules

- `suggestionStatus` and `completed` are separate states. Completion does not
  change whether a Todo was manual, pending review, accepted, or rejected.
- A manual create sets `suggestionStatus` to `manual`, `completed` to `false`,
  and `aiGeneratedAt` to `null`. Omitted `priorityScore` defaults to `50`;
  omitted `subtasks` defaults to an empty list.
- Accepting a suggestion updates the existing row from
  `pending_review` to `accepted`. It must not insert or copy another Todo row.
  The response returns the same Todo `id`. Rejecting updates that same row to
  `rejected`; it is excluded from the default list.
- Review is valid only for a Todo currently in `pending_review`. A review
  request for any other status must not create or duplicate a Todo.
- Todo edits use PATCH. If `subtasks` is supplied, it replaces the complete
  subtask list. `priorityScore` is an integer from 1 to 100.
- Completion is changed by patching `completed`. Filtering by completion,
  review status, and workspace can be combined; omitted filters do not filter
  those dimensions. By default the list only includes manual and accepted
  Todos. Use `suggestionStatus=pending_review` for the review list.
- Delete removes the selected owned Todo, regardless of its review status.
- Every read or mutation is scoped by the authenticated user. A workspace
  filter must also be constrained to a workspace owned by that user.

The internal `TodoSuggestionService` creates pending suggestions and returns
the existing Todo ID on a duplicate. Scoped database uniqueness applies to
AI suggestions. Manual Todos can share a title.
