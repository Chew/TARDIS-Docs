---
layout: default
title: Planets
keywords: [planet, planets, gallifrey, siluria, skaro, telos]
---

# Planets

The TARDIS plugin has 5 built-in planets from the Whoniverse. To enable the planets on the server use the
command `/tardisworld enable [gallifrey|karn|siluria|skaro|telos]` - this will enable the worlds on _planets.yml_, load the related
listener classes on the server, and generate the spawn chunks ready for TARDIS time travel.

### Prior to v4.9.0

The planets are created by installing custom datapacks on the server. To enable the planets on the server use the
command `/tardisworld load [gallifrey|siluria|skaro]` - this will install the appropriate custom dimension datapack on
the server, and the world will be generated on the next server restart. The worlds will be named according to vanilla
Minecraft conventions using the default world name as specified in `server.properties` e.g. _world_tardis_gallifrey_,
_world_tardis_siluria_, and _world_tardis_skaro_

The planets are listed and described below!

:::info

To get the best experience on these planets, it's recommended to enable the [Weeping Angels module](modules)

:::

## Planet Skaro

![planet skaro](/images/docs/skaro.jpg)

- This world is limited to the customised Desert biome.
- If configured, all water is acid and will harm / kill the player (wearing armour reduces the effect). Use a boat!
- Dalek structures will generate automatically as you explore the world — there are currently two Dalek building types, a big main building and a smaller corridor type one, and some other village type structures will also spawn nearby.
- Daleks will spawn in the big main buildings. There is a 10% chance that a Dalek will spawn flying in the air, but this can be disabled in the config described below.
- A random loot chest is located in the main Dalek building — wear plenty of armour if you want to raid these!
- <a id="buckets"></a>You can fill Acid Buckets and Rust Buckets by using an empty bucket on water and lava. Acid Buckets can be used to make Acid Batteries, which in turn can be used to make [Rift Manipulators](rift-manipulator). Rust Buckets are used in the crafting recipe for the [Rust Plague](http://tardis.wikia.com/wiki/Rust_plague) Sword - this deals more damage to Daleks (Use the TARDIS-Resource-Pack to see the textures).
- Skaro tress can be customised — see the related [config section](/configuration/generator) in _generator.yml_.

## Planet Gallifrey

![planet gallifrey](/images/docs/gallifrey.jpg)

- This world is limited to customised Badlands, Wooded Badlands and Eroded Badlands biomes.
- Time Lord structures will generate automatically as you explore the world — multiple buildings will be grouped in a
  small village.
- Time Lords (villagers) will spawn in these structures.
- You can configure whether villagers spawned in Gallifreyan structures will have TARDIS blueprints as their trades — see the related [config section](/configuration/planets) in _planets.yml_.
- A random loot chest is also located in the structures.
- Gallifrey tress can be customised — see the related [config section](/configuration/generator) in _generator.yml_.

## Planet Siluria

![planet siluria](/images/docs/siluria.jpg)

- This world is limited to the Bamboo Jungle and Bamboo Jungle Hills biomes.
- Structures will generate automatically as you explore the jungles.
- Silurians will spawn in these structures.
- A random loot chest is also located in the structures.

## Planet Telos

![planet telos](/images/docs/telos.jpg)

- This world is limited to the cold and snowy biomes.
- Due to its distance from the sun, Telos is in perpetual twilight. You can change this if you prefer a normal day/night cycle.
- Underground structures will generate automatically between level 25 and 45 as you explore the world.
- Cybermen will spawn in these structures.
- A random loot chest is also located in the structures.
- You can configure whether [Vastial](https://tardis.wiki/wiki/Vastial) deposits (white concrete powder) occur in the world. Mining vastial gives a chance of dropping gun powder.

![Cryogenic chamber](/images/docs/telos_cryo_1.jpg)

![Cryogenic chamber](/images/docs/telos_cryo_2.jpg)

## Planet Karn

![planet telos](/images/docs/karn.jpg)

- This world is limited to a red desert wasteland biome with terracotta ridges.
- Crashed Dalek spaceships can be found (shot down by The Sisterhood of Karn).
- Crashed Dalek spaceships contain chests of [Dalekanium](dalekanium) (between 1 - 5 per chest).
- [Dalekanium](dalekanium) can be crafted into tools, weapons and armour.
- [The Sisterhood of Karn](sisterhood-of-karn) can be found in mazes near the surface.
- You can trade with the Sisterhood to obtain the [Elixir of Life](/modules/regeneration#elixir-of-life)

![Cryogenic chamber](/images/docs/karn_crashed_ship.jpg)

![Cryogenic chamber](/images/docs/karn_ship_interior.jpg)

## Enabling Planets

All planets must be enabled using the `/tardisworld enable` command. There are some world specific options in
the [planets.yml configuration file](configuration/planets). Below is a sample code, and it is commented to describe
each line.

For acid potion effects, see
the [Bukkit PotionType Enum](https://jd.papermc.io/paper/26.3/org/bukkit/potion/PotionType.html).

```yaml title="/plugins/TARDIS/planets.yml"
# other config #
# Planet name
skaro:
  # Whether this world should be created and managed by TARDIS.
  # This must be enabled to load the world and requires a restart.
  enabled: false
  # Whether the world should generate vanilla structures
  generate_structures: true

  #### The following are exclusive to Skaro. ###
  # Whether all the water in the world is acid (and harms the player).
  acid: true
  # the amount of damage a player takes when in acid water each second.
  acid_damage: 5
  # Optional list of potion effects to give the player when they are in acid water.
  acid_potions:
    - WEAKNESS
    - POISON
  # Whether rust is enabled (used to gain Rust Buckets
  # an ingredient in crafting the Rust Plague Sword).
  rust: true
  # Whether or not to enable flying daleks
  flying_daleks: true

  ## other terrain options, see planets configuration ##

  # Exclusive to custom planets.
  # Should non-doctor who (vanilla) mobs spawn?
  spawn_other_mobs: true
gallifrey:
  # Whether villagers that spawn in Gallifreyan structures will sell TARDIS blueprints
  villager_blueprints:
      enabled: true
      # The number of uses a blueprint trade has - maximum usage is 16
      uses: 1
      # The % chance a villager will have a blueprint trade.
      chance: 20
telos:
  # Whether the world is kept in perpetual twilight
  twilight: true
  # whether vastial is enabled
  vastial:
    enabled: true
    # the pecentage chance that gunpowder will drop instead of white concrete powder
    gunpowder_chance: 30
# other config #
```

:::tip[tl;dr]

1. Use the command `/tardisworld enable [gallifrey|siluria|skaro|telos]`
2. (Re)start the server

:::