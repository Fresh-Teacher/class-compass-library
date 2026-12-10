<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- The application is one TanStack Start project with library, radio, and FreshFlix modules sharing the root shell; preserve their module-specific navigation, styling, and data flows because each section has distinct behavior.

- Movie and live-TV media instances belong to the root `FloatingVideoDock`; pages register presentation slots through `PersistentVideoSlot`, never mount separate media instances, so navigation preserves the media node and buffer.
- Floating video uses a manual native popover with a maximum-z-index fallback, so document viewers and ads cannot cover it without making the rest of the app modal.
- Intercept Back with TanStack's navigation blocker only while the audio dialog is expanded; minimise without stopping audio, then allow the next Back to navigate normally.
- Mini-video mode swaps only the control layout for essential Vidstack play/mute controls; keep the media provider mounted to preserve playback while avoiding full-layout menu portals in the tiny window.
- Memoize Vidstack source objects by URL/type; recreating them during presentation changes can trigger repeated source resets and freeze navigation.
- Persistent players own their media color tokens and unlayered, narrowly scoped control defaults; why: module token changes and Library legacy resets must not restyle players during navigation.
- When audio starts, pause video through `VideoPauseListener` before the native-video fallback; why: only Vidstack's player pause cancels queued live-TV autoplay requests that would otherwise restart video over radio.
