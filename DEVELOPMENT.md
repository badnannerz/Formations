# Formations — current design decisions (v0.13.8.64)

## Core modes and balance
- Architects, Tertiary, Support and Wild are distinct Arena modes; standard competitive sizes are 3s and 5s. Wild respects enabled color families. Speed has independent legacy mechanics.
- Generic same-color tribes and alternating-color bonuses are permanently retired in standard Arena; matching colors alone grant no generic combat reward. Preserve native color identities, counters, explicit Architect effects (including Congruence), and color-based Arcane recipes. CPU scoring no longer rewards obsolete generic color patterns.
- Geometry is a meaningful tactical reward: uniform, alternating, ascending, descending and 5s pyramid patterns; no 3s pyramids. Current geometry coefficients are unchanged following the GO 2 audit.
- Arcane recipes reward intentional crafting. One active standard Arcane per team, with existing anchor and companion requirements. Greater Arcane reinforcement targets ten underperformers: +12% anchor intrinsic ATK/HP at opening, 20% stronger rate-scaled effects; existing caps and activation rules retained. Stronger recipes unchanged.
- Tertiaries retain distinct attack identities and parent-secondary counter cycle: Green > Purple > Orange > Green. Chartreuse/Cyan parent Green; Magenta/Indigo parent Purple; Vermillion/Amber parent Orange. Tertiaries should generally beat parent secondaries, excel against intended counter targets and retain natural weaknesses. Individual .54 tuning is the baseline.
- Base retaliation removed; explicit Thorns and vampirism retained. Flip defaults off. Parity uses separate artwork/state: even shapes offensive +20% ATK/-20% HP; odd shapes defensive -20% ATK/+20% HP, without changing Arcane recipe identity.

## Crafting and readability
- Red, Yellow, Blue, White and Black may same-color split once per lineage; both offspring inherit the spent marker through crafting/evolution. Primary Moons cannot split. White, Black and composite Moons retain legal recipes. Rainbow is unsplittable. Existing split costs and evolution restrictions remain.
- Discreet x marker; keep crown/evolution markers unobstructed. Triangle empower chevron and effective percentage appear on affected recruits, with inspect detail.
- Mode-aware Legends, ingredient previews beneath tertiary shop roles and Colors recipe reference. No generic color bonus references in current standard-Arena guidance.
- Round Recovery Coach is a learning tool after individual lost rounds, not only the end of Arena. Prioritize smallest non-fusion color/shape/position changes, explain why and estimate pivot gold; fusion fallback if necessary. Potential future Alchemist ability, not gated now.
- Preserve saved games, audio, Android immersive UI, readability, offline behavior and version compatibility. Keep ROOTED repository unchanged.

Design notes are subordinate to the actual verified source and latest explicit user decisions; resolve inconsistencies rather than resurrecting obsolete rules.

## UI updates .63–.64
- Arena Arcane popup uses three shape illustrations, colored anchor and dark companions, shorter description and retained filters.
- Dragging an owned recruit shows its sale value on the fixed-position ghost, never changing the Sell button text or width mid-drag.
