# Changelog

## 1.0.4

- **Range with Luck Dice Automation:** the rifle now counts the range Luck Dice adds. Eldritch Blast with 2024 Spell Sniper fires at up to 360 ft instead of being refused past 240 ft, and the picker shows that range.
- **Distant Spell and Luck Dice's Eldritch Spear** now apply to the rifle's automatic attack and to the card's Attack button. Before, the spell was cast and the attack then cancelled as out of range. If a target is only in reach with Distant Spell and you don't choose it, the cast stops before anything is spent.
- **Several targets:** Luck Dice only cancels an attack at a single target, so with more than one the range check setting decides instead of always refusing.
- **Spells from items** (a wand's, for example) appear in the picker when they're listed on the spells tab, with the item's name.
- **Enchantments:** a range increase set on the attack itself is no longer counted twice, one that turns a touch spell into a ranged one carries over, and the rifle's +2 applies to spells with a fixed attack bonus.
- **Prepared spells:** using the rifle no longer raises the sheet's count of prepared spells.
- **dnd5e 6.3:** replaced a unit conversion call that dnd5e 6.1 deprecated and 6.3 removes.

## 1.0.3

- **Shared library:** logging and the token distance measurement now come from Scorpious187's Module Library, replacing this module's own copies. The items work as before.
- **Requires Scorpious187's Module Library 0.4.0.** Foundry offers to update it with this module.

## 1.0.2

- **Compatibility:** marked as verified for Foundry VTT 14.371 and dnd5e 6.1.2. Nothing in either update changes how the items work, so there are no code changes in this release.

## 1.0.1

- **Kilian's Eldritch Rifle:** a spell's range increases from enchantments (Eldritch Spear's *Increase Range*) were counted twice through the rifle. The rifle now doubles the spell's whole range once, increases included: a 5th-level warlock's Eldritch Blast with Eldritch Spear reaches (120 + 150) × 2 = 540 ft. With Luck Dice Automation 2.5.0 or later, the range it adds itself (Distant Spell, Spell Sniper, its own Eldritch Spear) is doubled by the rifle too.

## 1.0.0

**First release.** Homebrew magic items with their own automation for dnd5e 6 on Foundry VTT 14, built for dnd5e's native rolls with Scorpious187's Luck Dice Automation.

- **Kilian's Eldritch Rifle** (in the *Scorpious187's Custom Items* compendium). Channel Spell opens a picker of the wielder's prepared ranged spell attacks. The chosen spell is cast at **double range** and **+2 to hit**, so Eldritch Blast reaches 240 ft.
- Rolls made later from the card's Attack and Damage buttons use the channeled spell too. Slots, concentration and uses are spent from the real spell.
- **Luck Dice Automation:** beams and rays, target confirmation, Luck Dice on a miss, and range checks all use the channeled range and bonus.
- **Range check** world setting: off, ask, or refuse when targets are beyond the channeled range. With Luck Dice's attack automation on, out-of-range targets stop the cast before a slot is spent.
- **Scorpious187's Module Library** is installed automatically as a dependency. It provides family logging and update notices.
