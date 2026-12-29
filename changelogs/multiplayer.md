# Changelog

## [1.6.0] - 22:38 CET 29-12-2026

This version needs the modkit 1.5.0 or later. All players need this version.

### Added

- The option `Allow Direct Control` for the host. When it is off, no player can take a unit with the mod Direct Control.
- The mod works with new builds of the Graviteam Tactics games without an update. The 28 December 2026 build works.

### Fixed

- A squad that a guest places before the host's game is ready goes back to its place. It stood at two different places on
  the two PCs.

## [1.5.3] - 16:11 CET 27-12-2026

### Fixed

- Works with the 27 December 2026 update of Graviteam Tactics: Tunisia 1943 and Mius-Front. The 18 December 2026 build
  still works.

## [1.5.2] - 10:03 CET 27-12-2026

### Fixed

- A host can leave a lobby and open another server, or press Open the server more than once, in the same session.
  Before, the page answered "The server list does not answer" until the game restarted.

## [1.5.1] - 06:56 CET 27-12-2026

### Fixed

- Tanks and soldiers of the host's game no longer jump or twitch on the screens of the other players. They move
  smoothly.
- A shell that a player fires by hand and that just misses a unit is a miss for everybody. In 1.5.0, another player could
  see a hit.

## [1.5.0] - 05:21 CET 27-12-2026

### Changed

- All players need this version. Older versions do not see its servers.

### Fixed

- All players see the same shots: each shell and bullet that the host's game fires flies the same way for everybody.
  Before, each PC worked out its own shots, and one player could see a hit where another player saw nothing.

## [1.4.0] - 03:51 CET 27-12-2026

### Added

- Steel Armor: Blaze of War. Players fight its missions together or against each other, with tanks and soldiers under
  Direct Control. The server list is in its main menu too. Tested with two players on Linux.

## [1.3.0] - 21:41 CET 26-12-2026

### Changed

- The battle goes on while a player has another window in front of the game. Before, all players had to wait for the
  host.

### Fixed

- The crew of a gun stands at the same place for all players, also when some men wait behind the gun or fetch shells.

## [1.2.0] - 20:21 CET 26-12-2026

### Added

- A web page at <https://tactics.mattfor.com> with the open servers and the installation, and a page with pictures for
  each mod.

### Changed

- The texts in the game are neutral: `Player name`, `Place the units, then start the battle`.

### Fixed

- A server opens and stays open while another window is in front of the game.

## [1.1.0] - 16:55 CET 26-12-2026

### Added

- `MULTIPLAYER` in the list of the main menu. It opens the page with the servers.

## [1.0.0] - 16:01 CET 26-12-2026

### Added

- Battles for 2 to 8 players over the internet, together against the computer or against each other.
- A page in the main menu with the list of servers, the settings of an own server and the lobby.
- The deployment of all players at the same time, each with his own platoons.
- Direct Control of vehicles and soldiers in these battles.
- An encrypted connection from player to player, with an optional password.
- The hub, which keeps the list of servers.

[1.6.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.6.0
[1.5.3]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.5.3
[1.5.2]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.5.2
[1.5.1]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.5.1
[1.5.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.5.0
[1.4.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.4.0
[1.3.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.3.0
[1.2.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.2.0
[1.1.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.1.0
[1.0.0]: https://github.com/MattFor/graviteam-tactics-multiplayer/releases/tag/v1.0.0
