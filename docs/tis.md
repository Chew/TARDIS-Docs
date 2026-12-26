---
keywords: [info, information, tardis information, tis]
layout: default
title: TARDIS Information System
---

# TARDIS Information System

The TARDIS plugin includes an in-game help system. You can access this help by:

- Opening the [Control Menu](/control-menu) and clicking the _Info_ button
- Clicking a placed and updated Information System button
- Using the `/tardisinfo` command

:::info

As of TARDIS v7.2.2 the TARDIS Information System only uses Dialogs (for Java Edition) and Forms for (Bedrock Edition). See the `@depecated` warnings below.

:::

### Java dialog

![TARDIS Information System](/images/docs/information_system_dialog.jpg)

### Bedrock form

![TARDIS Information System](/images/docs/information_system_form.jpg)

## `@deprecated` Player preference

There are two player preferences related to the TARDIS Information System:

| Preference |  |  |
| ---- | --- | --- |
| `info` | description | Sets whether the to show the TARDIS Information System inventory GUI or the chat based interface. May be affected by the `dialogs` preference. |
|  | usage | `/tardisprefs info [on\|off]` |
| `dialogs` | description | Toggle whether dialogs are shown (where available) instead of inventory GUIs. |
|  | usage | `/tardisprefs dialogs [on\|off]` |

### `@deprecated` Chat interface

![TARDIS Information System](/images/docs/information_system_chat.jpg)

### `@deprecated` Inventory GUI

![TARDIS Information System](/images/docs/information_system_gui_1.jpg)

![TARDIS Information System](/images/docs/information_system_gui_2.jpg)
