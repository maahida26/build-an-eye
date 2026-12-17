# Game copy review

Original snapshot of commit `a81bccd`. Start with the dropdowns and animal facts. Check each box after replacing the wording in the linked source or deciding to keep it. Editing this checklist alone does not change the game.

**User** marks supplied wording. **AI** marks wording generated in this session. **Mixed** marks earlier wording edited by the assistant. **Review** flags inherited copy whose authorship the initial commit does not establish. These tags apply to the quoted text. Short interface labels are grouped for context. The five ratio options came from the user.

Links point into the editable files in `copy/`. Use the Markdown headings if lines move. Braces represent changing values. Biology claims here are copied for review and have not been fact-checked.


## What is this? dropdowns

Keep these descriptions focused on biology. Token instructions belong on the home page.

- [x] **User** [Type of eye · info](copy/parameters.md#L3) — There are 10 fundamentally different types of eyes. Camera eyes have a pupil that lets in light and can change in size. Most camera eyes have a single lens that focuses the light onto the retina, which processes a clear, detailed image from the light. The clarity, or resolution, of this image can be changed through a change in the aperture. Compound eyes are composed of thousands of small units called ommatidia, with each of these units having its own tiny lens, with a fixed aperture, and capturing a small part of the visual field. Spatial information is lost as light passes through, so each ommatidia only detects average intensity and color. This eye is very helpful in detecting quick movement but has poor resolution, or acuity.
- [x] **User** [Aperture · info](copy/parameters.md#L7) — Aperture is the opening in a lens through which light passes to enter. A greater aperture allows more light in while a smaller aperture allows less light in. We can understand aperture as the pupil diameter in camera eyes or facet diameter in compound eyes.
- [x] **User** [Aperture variability · info](copy/parameters.md#L11) — To what degree can your organism change its aperture by restricting or expanding its pupil?
- [x] **User** [Photoreceptor density · info](copy/parameters.md#L15) — Photoreceptors are **specialized cells that detect light**. Rods and cones are the two main types of photoreceptors in vertebrate eyes. Photoreceptors are also found in ommatidia of compound eyes.
- [x] **User** [Rod-to-cone ratio · info](copy/parameters.md#L19) — Rods and cones are the two main types of photoreceptors, which are specialized cells for detecting light, in vertebrate eyes. Rods are tall, cylindrical, and very sensitive to light. They’re used primarily for dim light environments and can’t see color. Cones are cone-like structures with a circular bottom and pointed top, and are much less sensitive to light than rods. However, they can detect colors.
- [x] **User** [Rods · info](copy/parameters.md#L23) — Rods and cones are the two main types of photoreceptors, which are specialized cells for detecting light, in vertebrate eyes. Rods are tall, cylindrical, and very sensitive to light. They’re used primarily for dim light environments and can’t see color.
- [x] **User** [Cones · info](copy/parameters.md#L27) — Cones are cone-like structures with a circular bottom and pointed top, and are much less sensitive to light than rods. However, they can detect colors.
- [x] **User** [Rod length · info](copy/parameters.md#L31) — The longer a rod is, the more opsins it can fit in its outer segment. Opsins are light-sensitive proteins that detect light and convert them into cellular signals. Having more opsins allows for detection of weaker light signals, but it also increases noise. Noise refers to spontaneous random electrical signals generated inside the rods in the absence of light. These “false alarm” signals can obscure electrical response to photons and determine how sensitive the eye is to faint light.
- [x] **User** [Color vision · info](copy/parameters.md#L35) — In vertebrates, color vision typically depends on how many classes of cone cells an organism has. Typically, the more cone cell classes you have, the more colors you can detect. Monochromats only see shades of gray while tetrachromats have the same color vision as trichromats (i.e. humans) and can also detect ultraviolet light. Some organisms have even more classes, and can see even more!
- [ ] **Review** [Eye position · info](copy/parameters.md#L39) — Forward-facing eyes overlap their views, giving depth perception (binocular vision), which helps hunters judge the distance to prey. Eyes on the sides of the head see almost all the way around, which helps spot danger, but they overlap very little.
- [x] **User** [Tapetum lucidum · info](copy/parameters.md#L43) — The tapetum lucidum is a layer of tissue behind the eye’s retina that reflects visible light back through the retina. This increases the amount of light available to the photoreceptors, improving animals’ ability to see in dim light environments.
- [x] **User** [Multizonality · info](copy/parameters.md#L251) — The organism’s eyes are split into **specialized upper (dorsal) and lower (ventral) zones**, similar to a **bifocal** lens. The dorsal zone faces the sky, with **larger facets** that improve prey detection. The ventral zone faces the ground, with **smaller facets** that detect longer wavelengths, which is helpful in observing land patterns.
- [x] **User** [Bioluminescence · info](copy/parameters.md#L47) — Many deep sea organisms produce light by chemical reactions within their body. Organisms may have visual adaptations to see the bioluminescence produced by themselves or organisms, which facilitates prey detection and communication.

## Animal cards, missions, outcomes and real-eye facts


### Cat

- [ ] **User** [name](copy/animals.md#L3) — Domestic cat
- [ ] **Review** [short](copy/animals.md#L7) — cat
- [ ] **Review** [sub](copy/animals.md#L11) — A backyard by moonlight
- [ ] **Review** [intro](copy/animals.md#L15) — Night has fallen over the backyard. Somewhere by the fence, a mouse is creeping through the grass. Design an eye that can find it by moonlight.
- [ ] **Review** [yes](copy/animals.md#L19) — You spotted the mouse by the fence. Pounce!
- [ ] **Review** [no](copy/animals.md#L23) — The mouse slipped away into the dark grass.
- [ ] **Review** [facts[0]](copy/animals.md#L27) — Slit pupils open into huge circles at night and narrow to thin slits in sunlight. Their size can change far more than a human pupil’s can.
- [ ] **Review** [facts[1]](copy/animals.md#L31) — The retina is packed with rods, and a tapetum lucidum bounces light back through them. That is the source of the green eyeshine.
- [ ] **Review** [facts[2]](copy/animals.md#L35) — Cats have two cone types, so they are dichromats: they see blues and yellows well but mix up reds and greens.
- [ ] **Review** [facts[3]](copy/animals.md#L39) — Eyes face forward for strong depth perception, which is ideal for judging a pounce.

### Dragonfish

- [ ] **Review** [name](copy/animals.md#L43) — Stoplight loosejaw dragonfish
- [ ] **Review** [short](copy/animals.md#L47) — dragonfish
- [ ] **Review** [sub](copy/animals.md#L51) — The deep sea, 1,000 m down
- [ ] **Review** [intro](copy/animals.md#L55) — No sunlight reaches this deep. The only light comes from glowing animals, mostly blue. Your dragonfish has a secret: an organ under its eye that shines a red searchlight. Can your eye see what that beam lights up?
- [ ] **Review** [yes](copy/animals.md#L59) — You caught the shrimp in your red searchlight. It never saw you coming.
- [ ] **AI** [no](copy/animals.md#L63) — The shrimp stayed hidden in the dark.
- [ ] **Review** [facts[0]](copy/animals.md#L67) — Almost no deep-sea animals can see red light, so the loosejaw’s red searchlight works like a sniper scope: it lights up prey that never notices.
- [ ] **Review** [facts[1]](copy/animals.md#L71) — Its retina is made of rods, and very long ones, to catch every scrap of light. It uses huge pupils and a reflective layer behind the retina too.
- [ ] **Review** [facts[2]](copy/animals.md#L75) — Like most fish, its pupils barely change size. It breaks the cone rule too. It sees red with almost no cones, using extra rod pigments plus a pigment made from chlorophyll, probably taken from the tiny copepods it eats.
- [ ] **Review** [facts[3]](copy/animals.md#L79) — Its eyes sit on the sides of its head, angled slightly forward.

### Dragonfly

- [ ] **Review** [name](copy/animals.md#L83) — Dragonfly
- [ ] **Review** [short](copy/animals.md#L87) — dragonfly
- [ ] **Review** [sub](copy/animals.md#L91) — A sunny pond
- [ ] **Review** [intro](copy/animals.md#L95) — It’s a bright summer afternoon over the pond. Gnats and flies are darting around, some right at the edges of your view. A dragonfly catches its prey in midair, so it needs to see in almost every direction at once.
- [ ] **Review** [yes](copy/animals.md#L99) — You spotted the gnat swarm at the edge of your view and snatched one out of the air.
- [ ] **Review** [no](copy/animals.md#L103) — The gnats at the edge of your view went unnoticed.
- [ ] **Review** [facts[0]](copy/animals.md#L107) — A dragonfly’s two compound eyes are enormous. Each can have tens of thousands of ommatidia, and together they wrap around almost the whole head, giving nearly 360° vision.
- [ ] **Review** [facts[1]](copy/animals.md#L111) — Insects don’t have rods and cones. Their photoreceptors work differently, but in this game they count as cones because they give color and detail in bright light.
- [ ] **Review** [facts[2]](copy/animals.md#L115) — Dragonflies carry an unusually large number of opsin genes, many more than humans have, including ones for ultraviolet light. That puts them well beyond tetrachromacy, and their color vision may be richer than any bird’s.
- [ ] **Review** [facts[3]](copy/animals.md#L119) — Their pupils can’t change size, but they also have three tiny simple eyes (ocelli) on top of the head that help them stay level in flight.

### Falcon

- [ ] **Review** [name](copy/animals.md#L123) — Peregrine falcon
- [ ] **Review** [short](copy/animals.md#L127) — falcon
- [ ] **Review** [sub](copy/animals.md#L131) — High above farmland
- [ ] **Review** [intro](copy/animals.md#L135) — You’re circling high above the fields in blazing sun. Far below, a pigeon is flying. Spot it, then judge the distance for a dive at over 300 km/h.
- [ ] **Review** [yes](copy/animals.md#L139) — You spotted the pigeon far below. Time to dive!
- [ ] **Review** [no](copy/animals.md#L143) — The pigeon is just a blur among the fields.
- [ ] **Review** [facts[0]](copy/animals.md#L147) — Peregrines have some of the sharpest eyes of any animal, with a retina packed with cones.
- [ ] **Review** [facts[1]](copy/animals.md#L151) — Each eye has two foveae (spots of extra-sharp vision): one looking sideways and one looking forward.
- [ ] **Review** [facts[2]](copy/animals.md#L155) — With four cone types, including one sensitive to violet and ultraviolet, birds see colors we cannot, including UV patterns on feathers.
- [ ] **Review** [facts[3]](copy/animals.md#L159) — Birds can widen and narrow their pupils quickly, even by choice. Its eyes face partly forward, giving enough overlap to judge depth while still seeing wide. As a daytime hunter, it has no tapetum.

## Home and instructions

- [ ] **Review** [Tab title](copy/general.md#L3) — Build an eye
- [ ] **Review** [Heading](copy/general.md#L3) — Build an eye
- [ ] **Review** [Introduction](copy/general.md#L7) — Choose an animal and you'll land in its habitat. Design its eye with 45 tokens. Then see its world through the eye you built and find out whether it would survive.
- [ ] **Review** [Instructions](copy/general.md#L11) — How to play
- [ ] **Review** [Step 1](copy/general.md#L15) — Pick an animal. You’ll see the place where it lives and what it needs to find there.
- [ ] **Mixed** [Step 2](copy/general.md#L23) — Spend your 45 tokens. Each part of the eye has a price. Sliders cost 1 token per step, buttons show their price, and both eye position and rod-to-cone ratio are free. Each eye type remembers its own design and balance while you try the others.
- [ ] **Review** [Step 3](copy/general.md#L31) — Watch the scene change. The picture always shows the world through the eye you’re building. Switch to “Through the human eye” to compare it with how you would see the same place.
- [ ] **Review** [Step 4](copy/general.md#L39) — Press Test my eye. You’ll get a score and a tip. Then see the real animal’s eye.

## Feedback after testing

- [ ] **AI** [Dim · other eyes](copy/feedback.md#L75) — Your world is too dark. Try a wider aperture or more photoreceptors.
- [ ] **AI** [Bright · other eyes](copy/feedback.md#L79) — Your view is washed out. Try a smaller aperture.
- [ ] **Mixed** [Dim · camera](copy/feedback.md#L83) — Your world is too dark. Try a wider aperture, more aperture variability, a higher rod-to-cone ratio, longer rods or a tapetum lucidum.
- [ ] **Mixed** [Bright · camera](copy/feedback.md#L87) — Your eye lets in far too much light for this place, so everything washes out. Try a smaller aperture, more aperture variability, a lower rod-to-cone ratio or no tapetum.
- [ ] **AI** [Detail · camera](copy/feedback.md#L91) — Try higher photoreceptor density. In bright light, a lower rod-to-cone ratio can also sharpen detail.
- [ ] **AI** [Detail · compound](copy/feedback.md#L95) — Try increasing photoreceptors or switching to a sharper eye type.
- [ ] **AI** [Detail · pinhole](copy/feedback.md#L99) — Try increasing photoreceptor density or switching to a sharper eye type.
- [ ] **Review** [Color](copy/feedback.md#L103) — This animal needs more color channels to pick out what matters here.
- [ ] **AI** [Red light](copy/feedback.md#L107) — Try an all-rod eye with a reflective tapetum or add a second visual pigment to detect the red beam.
- [ ] **AI** [Searchlight off](copy/feedback.md#L119) — Turn on bioluminescence to light up the shrimp.
- [ ] **Review** [Eye position](copy/feedback.md#L111) — Your eyes point the wrong way for this lifestyle. Think about whether this animal hunts (depth) or needs to see all around.
- [ ] **Review** [No weak factor](copy/feedback.md#L115) — Every part of this eye suits the animal. Nicely done.
- [ ] **Review** [85–100](copy/feedback.md#L23) — Evolution approves
- [ ] **Review** [65–84](copy/feedback.md#L27) — A survivor
- [ ] **Review** [40–64](copy/feedback.md#L31) — Struggling
- [ ] **Review** [0–39](copy/feedback.md#L35) — Wouldn’t last a day
- [ ] **Review** [Comparison heading](copy/feedback.md#L59) — The real {animal}’s eye
- [ ] **Review** [Comparison summary](copy/feedback.md#L63) — Its eye costs {cost} tokens in this game and scores {score}.

## Controls, readouts and navigation

- [ ] **Review** [Back](copy/general.md#L127) — ← All animals
- [ ] **Review** [View group](copy/general.md#L131) — View
- [ ] **Review** [Default view button](copy/general.md#L135) — Through the animal’s eye
- [ ] **Review** [Comparison](copy/general.md#L139) — Through the human eye
- [ ] **Review** [Canvas accessibility label](copy/general.md#L143) — The habitat as seen through your eye design
- [ ] **Review** [Balance](copy/general.md#L147) — {remaining} of 45 tokens left
- [ ] **Review** [Test](copy/general.md#L151) — Test my eye
- [ ] **Review** [Animal view button](copy/general.md#L135) — Through the {short name}’s eye
- [ ] **Review** [Control label](copy/parameters.md#L51) — Type of eye
- [ ] **Review** [Control label](copy/parameters.md#L55) — Aperture / Small / Wide
- [ ] **Review** [Control label](copy/parameters.md#L67) — Aperture variability / Fixed / Very flexible
- [ ] **Review** [Control label](copy/parameters.md#L79) — Photoreceptor density / None / Many
- [ ] **Review** [Control label](copy/parameters.md#L91) — Rod-to-cone ratio
- [ ] **Review** [Control label](copy/parameters.md#L95) — Rods / None / Many
- [ ] **Review** [Control label](copy/parameters.md#L107) — Cones / None / Many
- [ ] **Review** [Control label](copy/parameters.md#L119) — Rod length / Short / Long
- [ ] **Review** [Control label](copy/parameters.md#L131) — Color vision
- [ ] **Review** [Control label](copy/parameters.md#L135) — Eye position / Facing forward / On the sides
- [ ] **Review** [Control label](copy/parameters.md#L147) — Tapetum lucidum
- [x] **User** [Compound aperture note](copy/parameters.md#L155) — Aperture is always fixed for compound eyes
- [x] **User** [Control label](copy/parameters.md#L159) — Multizonality
- [ ] **Review** [Eye button](copy/parameters.md#L203) — Pit & pinhole
- [ ] **Review** [Eye button](copy/parameters.md#L207) — Compound
- [ ] **Review** [Eye button](copy/parameters.md#L211) — Camera
- [ ] **User** [Ratio options](copy/parameters.md#L215) — All Cones / Low / Medium / High / All Rods
- [ ] **Review** [Color options and full names](copy/parameters.md#L163) — Mono / Monochromacy / Di / Dichromacy / Tri / Trichromacy / Tetra / Tetrachromacy / 5 or more / Five or more color classes
- [ ] **Review** [Tapetum buttons](copy/parameters.md#L235) — None / Yes
- [ ] **User** [Bioluminescence options](copy/parameters.md#L243) — No / Yes
- [ ] **Review** [Disclosure](copy/general.md#L155) — What is this?
- [ ] **AI** [Ratio cost](copy/general.md#L163) — {option} · Free
- [ ] **Review** [Costs](copy/general.md#L159) — Free / {count} token / {count} tokens
- [ ] **Review** [Light](copy/general.md#L67) — Nearly black / Dim and grainy / Good / Washed out
- [ ] **Review** [Sharpness](copy/general.md#L83) — Razor sharp / Clear / Soft and blurry / Very blurry
- [ ] **Review** [Color](copy/general.md#L99) — Shades of gray / 2 color channels / 3 color channels / 4, including UV / 5 or more, including UV / (extra pigment for red light)
- [ ] **Review** [Readout headings and view](copy/general.md#L51) — Light / Sharpness / Color / View / {field}° around, {overlap}° with depth
- [ ] **Review** [Score factors](copy/feedback.md#L3) — Light level / Sharpness / Color / Sees red light / Eye position
- [ ] **Review** [Ratio caption](copy/feedback.md#L39) — Rods : cones
- [ ] **Review** [Position descriptions](copy/feedback.md#L43) — Facing forward / All around / Partly forward, partly sideways
- [ ] **Review** [Score](copy/feedback.md#L55) — {score}/ 100
- [ ] **Review** [Actions](copy/feedback.md#L67) — See through the real eye / Next animal

## Search metadata

- [ ] **Review** [claude:search](copy/general.md#L47) — An educational eye-design game. Pick a cat, dragonfly, stoplight loosejaw dragonfish or peregrine falcon, spend 45 tokens on aperture, aperture variability, rods and cones, rod length, color vision, eye position, tapetum lucidum and eye type, then see the animal's habitat through the eye you built. It scores how well the eye suits the animal and shows the real animal's eye. Like a biology simulation or vision sandbox.

## Progression and exit survey

- [x] **User** [Home actions](copy/general.md#L179) — Start / Keep playing / Take exit survey / Play again
- [x] **User** [Results actions](copy/feedback.md#L159) — Retry / Yay! Exit survey
- [x] **User** [Survey question and choices](copy/general.md#L199) — Why is there no singular perfect eye?
- [ ] **AI** [Survey feedback](copy/general.md#L219) — Correct! D: All of the above. / The correct answer is D: All of the above.
