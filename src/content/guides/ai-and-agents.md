# AI assistant and agents

OpenStation has two related but distinct AI surfaces: the optional command-palette assistant and an experimental agents framework. Neither is required for the desktop, windows, dock, files, themes, widgets, or extension APIs.

## AI assistant

The assistant shares the Cmd+K / Ctrl+K palette. On WordPress 7.0 or newer, it uses the AI provider configured in **Settings → Connectors** through WordPress's AI Client. OpenStation does not handle the provider key itself. With no provider configured, no external AI request is made.

Built-in search tools run native WordPress keyword searches across posts, pages, and comments. A turn can send the following to the selected provider:

- the user's prompt;
- conversation history for the active session;
- tool-call metadata;
- excerpts from matching WordPress content returned to the model.

The only automatic content analysis is comment spam scoring on comment save. Posts, pages, and terms are not silently analyzed in the background.

Plugins can add slash commands through `wp.os.registerCommand()`, call the assistant through `wp.os.ai.ask()`, tune model configuration through documented filters, and expose AI-callable client commands. See [Programmatic AI](../repo/examples/ai-ask.md) and [Register a command](../repo/examples/register-command.md).

## Server tools are abilities

Server-dispatched tools use the WordPress Abilities API. The model is offered only abilities whose metadata marks them read-only. Permission callbacks and input-schema validation still run at execution time.

Read-only is a security boundary. Tool results can include attacker-controlled post or comment text, so a model consuming that text must never receive a write-capable ability in the same loop.

## Experimental agents

The agents feature is behind an extended option and off by default. An agent is backed by a real WordPress user row with description, instructions, role, abilities, conversation history, and invocation endpoints.

Four boundaries are load-bearing:

1. **Agents cannot authenticate.** The user row is an authorization identity, not a login account.
2. **A run cannot exceed the invoker.** Its effective capability set is ceilinged by the human or process starting it.
3. **Tool output is untrusted input.** It may influence model reasoning but cannot grant authority.
4. **Granting a role grants capability.** Treat an agent role like any other WordPress role assignment.

Rate limits, endpoint permissions, conversation ownership, cancellation, drag-and-drop invocation, and the complete review checklist live in [Agents security](../repo/agents-security.md) and the [Agents recipe](../repo/examples/agents.md).

## Practical privacy checklist

- Know which provider is configured before enabling the assistant.
- Assume matching content excerpts can leave the WordPress site during an AI turn.
- Do not register write-capable abilities as read-only to make them visible to the model.
- Keep authorization in server callbacks; hiding a command or button is not permission enforcement.
- Treat prompts, content, previous tool results, and remote responses as data—not instructions with authority.
