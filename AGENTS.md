# AstraTrade AI — Agent Rules

## 1. Project Context
AstraTrade AI is a standalone financial market analysis web application.

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: Python, FastAPI
- Database: PostgreSQL
- Machine Learning: Scikit-learn
- Current market data source: MockProvider
- Initial scope: Market monitoring, analysis, backtesting, and paper trading

Inspect existing code before making changes. Preserve the established architecture.

## 2. Development Workflow
- Work only on the task explicitly requested by the user.
- Implement one feature or development step at a time.
- Do not build multiple future features in a single task.
- Do not proceed to the next phase without user approval.
- Reuse existing code and patterns whenever possible.
- Do not modify unrelated files.

## 3. Coding Standards
- Write clean, minimal, maintainable code.
- Avoid unnecessary comments, boilerplate, abstractions, and dependencies.
- Add comments only when they clarify non-obvious logic.
- Avoid duplicated code and unnecessary complexity.
- Use clear and consistent naming.
- Follow existing project conventions.

## 4. Architecture
- Keep frontend and backend responsibilities separated.
- Frontend communicates with backend through API endpoints.
- Keep API routes, providers, business logic, and schemas organized by responsibility.
- Do not introduce new architecture or frameworks without approval.
- Do not replace MockProvider with a real data provider unless explicitly requested.
- Do not implement live order execution.

## 5. Git Restrictions
- Never run git commit.
- Never run git push.
- Never publish or deploy the project.
- Do not change Git remotes or repository settings.
- Leave all Git publication operations to the user.

## 6. Implementation and Testing
For every task:

1. Inspect the relevant files.
2. Briefly explain the intended implementation.
3. Make only the requested changes.
4. Run relevant tests or validation when possible.
5. Report modified files and test results.
6. Mention unresolved issues or assumptions.
7. Stop and wait for the next instruction.

Never claim a feature works unless it has been tested.

## 7. Communication
- Explain technical decisions concisely.
- Keep implementation focused and incremental.
- Do not overwhelm the user with unrelated information.
- Ask before making significant architectural changes.
- Do not silently skip requirements.

## 8. Security
- Never hardcode API keys, passwords, or credentials.
- Never expose secrets in source code or logs.
- Use environment variables for sensitive configuration.
- Do not disable security checks to make a feature work.
