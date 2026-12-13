window.LONE_DATA={
  "version": 2,
  "cast": {
    "Mio": {
      "role": "Station archivist",
      "hair": "#b9718e",
      "cloth": "#65364e",
      "accessory": "ribbon",
      "asset": 0,
      "skin": "#e3b6bc"
    },
    "Ren": {
      "role": "Photographer",
      "hair": "#332c3d",
      "cloth": "#342b3b",
      "accessory": "camera",
      "asset": 1,
      "skin": "#d4aab1"
    },
    "Sae": {
      "role": "Radio operator",
      "hair": "#b49ab7",
      "cloth": "#42364d",
      "accessory": "headphones",
      "asset": 2,
      "skin": "#e3b9c1"
    },
    "Yuna": {
      "role": "Painter",
      "hair": "#533442",
      "cloth": "#8b5768",
      "accessory": "flower",
      "asset": 3,
      "skin": "#e2b7bb"
    },
    "Iori": {
      "role": "Gardener",
      "hair": "#7c544d",
      "cloth": "#584345",
      "accessory": "scarf",
      "asset": 4,
      "skin": "#d8adad"
    }
  },
  "chapters": [
    {
      "title": "The train that never arrives",
      "loc": "station",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "Rain hangs between the cherry branches. Every departure board reads 19:14. Your pocket contains a blank ticket and a photograph of the station taken from behind a locked gate."
        ],
        [
          "Mio",
          "You found your way here. Good. I thought the station had forgotten another visitor."
        ],
        [
          "You",
          "Which train am I waiting for?"
        ],
        [
          "Mio",
          "I don't remember selling you a ticket. The machine won't open until its lanterns are in the correct order."
        ],
        [
          "Narrator",
          "A tiny figure in the photograph stands where Mio is standing now. It has no shadow."
        ]
      ],
      "clues": [
        "Moon is first.",
        "Blossom is between the others.",
        "Key is last."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Key",
          "Moon",
          "Blossom"
        ],
        "answer": [
          "Moon",
          "Blossom",
          "Key"
        ],
        "prompt": "Set the lantern sequence."
      },
      "reveal": "The machine prints a ticket dated tomorrow. Mio reads it twice. \"We haven't had a tomorrow for a long time.\"",
      "decision": [
        "Give Mio the ticket",
        "Keep the ticket in the archive"
      ]
    },
    {
      "title": "The impossible hour",
      "loc": "archive",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "The archive smells of wet paper. Four negatives show the same street from precisely the same angle, but the figures are different."
        ],
        [
          "Ren",
          "I took these. Or someone with my camera did. Look at the timestamps. Something has copied a minute."
        ],
        [
          "You",
          "Why do you keep the negatives?"
        ],
        [
          "Ren",
          "Because the printed copies keep changing. The originals might still be reliable."
        ],
        [
          "Narrator",
          "He places the negatives under a magnifier. A light flickers behind a cabinet."
        ]
      ],
      "clues": [
        "Card A: 19:11, scratch on the left edge.",
        "Card B: 19:14, clear negative.",
        "Card C: 19:11, identical scratch and rain.",
        "Card D: 19:17, clear negative."
      ],
      "puzzle": {
        "type": "pair",
        "items": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": [
          "A",
          "C"
        ],
        "prompt": "Identify the two duplicated records."
      },
      "reveal": "A drawer opens. A negative shows you arriving, before you arrived. Ren asks you to preserve it.",
      "decision": [
        "Promise to preserve the negatives",
        "Question Ren's memory"
      ]
    },
    {
      "title": "Broadcast from tomorrow",
      "loc": "radio",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "The tuning needle moves although nobody touches it. The room is warm; the headphones are cold."
        ],
        [
          "Sae",
          "I collect the words the station won't let us say. Tonight the broadcast arrived a day early."
        ],
        [
          "You",
          "What does it say?"
        ],
        [
          "Sae",
          "Three channels. We need the one about keeping a memory. Don't let it fall back into the repeat channel."
        ],
        [
          "Narrator",
          "Your own footsteps emerge from the speaker. Sae switches it off. The footsteps continue in the headphones."
        ]
      ],
      "clues": [
        "88 MHz: RETURN.",
        "94 MHz: REMEMBER.",
        "102 MHz: REPEAT."
      ],
      "puzzle": {
        "type": "dial",
        "items": [
          88,
          102
        ],
        "answer": 94,
        "prompt": "Tune the receiver to the memory frequency."
      },
      "reveal": "The receiver says RECORD ACCEPTED. A second recording plays the ticket machine printing tomorrow's date.",
      "decision": [
        "Tell Sae about the photograph",
        "Keep the photograph private"
      ]
    },
    {
      "title": "Gallery of absent faces",
      "loc": "studio",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "Unfinished portraits crowd the studio under a pink moon. Dried petals sit beside each easel. Every face is absent."
        ],
        [
          "Yuna",
          "I paint the people who visit. They usually return to tell me what I got wrong."
        ],
        [
          "You",
          "Why are the labels scratched out?"
        ],
        [
          "Yuna",
          "Somebody changed them. Find the false label and I'll show you what's beneath it."
        ],
        [
          "Narrator",
          "One canvas trembles in a room without wind."
        ]
      ],
      "clues": [
        "A: front Tuesday, reverse Tuesday.",
        "B: front Wednesday, reverse Friday.",
        "C: front Monday, reverse Monday."
      ],
      "puzzle": {
        "type": "select",
        "items": [
          "A",
          "B",
          "C"
        ],
        "answer": "B",
        "prompt": "Which painting has an altered label?"
      },
      "reveal": "Under the false label is a photograph taken from inside the station clock. Yuna has never seen the inside of the clock.",
      "decision": [
        "Help restore the label",
        "Leave the label blank"
      ]
    },
    {
      "title": "The reversed garden",
      "loc": "garden",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "A stone basin reflects a path that does not exist in the garden. Cherry petals drift upward."
        ],
        [
          "Iori",
          "The basin isn't a portal. It's an old map."
        ],
        [
          "You",
          "An old map of what?"
        ],
        [
          "Iori",
          "The town before it rearranged itself. The directions are mirrored, but their order is intact."
        ],
        [
          "Narrator",
          "The real gate has two arrow buttons polished smooth by use."
        ]
      ],
      "clues": [
        "Reflected route: LEFT, RIGHT, RIGHT.",
        "The mirror swaps left and right.",
        "Keep the original reading order."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Left",
          "Right"
        ],
        "answer": [
          "Right",
          "Left",
          "Left"
        ],
        "prompt": "Enter the unmirrored route."
      },
      "reveal": "The gate opens into a second garden. Its tree has no shadow. Iori asks you not to touch either reflection.",
      "decision": [
        "Take a fallen blossom",
        "Leave the garden untouched"
      ]
    },
    {
      "title": "The fourth chair",
      "loc": "waiting",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "Four cups sit on the waiting-room table. Three are warm. The fourth nameplate is completely blank."
        ],
        [
          "Mio",
          "We met here every evening. Ren brought his camera, Sae the radio, and I brought the tickets."
        ],
        [
          "You",
          "Who occupied the other seat?"
        ],
        [
          "Mio",
          "I can almost remember. Nobody changed seats. Work out where Ren was sitting."
        ],
        [
          "Narrator",
          "A folded card reads IF A NAME IS LOST, DO NOT INVENT ONE."
        ]
      ],
      "clues": [
        "Seats A through D run left to right.",
        "Ren sits immediately left of Sae.",
        "Mio sits at D. Sae does not sit at B."
      ],
      "puzzle": {
        "type": "select",
        "items": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": "B",
        "prompt": "Where did Ren sit?"
      },
      "reveal": "Seat A is empty. Mio reaches for a name that won't come. Someone has carefully erased the fourth entry.",
      "decision": null
    },
    {
      "title": "The silent bell",
      "loc": "tower",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "The bell swings without making a sound. Across the courtyard, windows light up in a repeating sequence."
        ],
        [
          "Ren",
          "The town used light when the old sound system failed."
        ],
        [
          "You",
          "What is the signal for?"
        ],
        [
          "Ren",
          "A service door. The two patterns alternate. I think the tower was built to hide something below it."
        ],
        [
          "Narrator",
          "The clock hand pauses above a square cut in the wall."
        ]
      ],
      "clues": [
        "Pattern A: SHORT, SHORT, LONG.",
        "Pattern B: LONG, SHORT, SHORT.",
        "A follows B."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Short",
          "Long"
        ],
        "answer": [
          "Short",
          "Short",
          "Long"
        ],
        "prompt": "Repeat the signal that follows B."
      },
      "reveal": "The clock hand moves. A hidden staircase unfolds beneath the bell. Ren lowers his camera.",
      "decision": null
    },
    {
      "title": "The borrowed name",
      "loc": "archive",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "A new ledger has appeared in the archive. Several names have been replaced by three-letter strings."
        ],
        [
          "Sae",
          "The backup alphabet uses an offset. Somebody thought that would keep the names safe."
        ],
        [
          "You",
          "Which name are we restoring?"
        ],
        [
          "Sae",
          "NJP. The portrait in the corner changes whenever I try to read it aloud."
        ],
        [
          "Narrator",
          "The pages are numbered from zero. The first page is missing."
        ]
      ],
      "clues": [
        "Move each letter backward one place in the alphabet.",
        "N becomes M; J becomes I.",
        "P becomes O."
      ],
      "puzzle": {
        "type": "code",
        "items": [],
        "answer": "MIO",
        "prompt": "Decode NJP."
      },
      "reveal": "Mio's portrait returns to the wall. The frame beside it remains empty.",
      "decision": null
    },
    {
      "title": "The impossible map",
      "loc": "garden",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "A sign marked TOWER faces a brick wall. The garden path leads back to itself."
        ],
        [
          "Iori",
          "We can only trust the stable roads. The others were added to make the town look complete."
        ],
        [
          "You",
          "How do we reach the tower?"
        ],
        [
          "Iori",
          "Start at the archive. Follow the connections in order. We can't go through walls."
        ],
        [
          "Narrator",
          "The translucent map has the same outline as your ticket."
        ]
      ],
      "clues": [
        "Archive connects only to Station.",
        "Station connects to Archive and Garden.",
        "Garden connects to Station and Tower."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Tower",
          "Garden",
          "Station",
          "Archive"
        ],
        "answer": [
          "Archive",
          "Station",
          "Garden",
          "Tower"
        ],
        "prompt": "Trace the route from Archive to Tower."
      },
      "reveal": "A service hatch opens onto a corridor beneath the entire town. Its walls are older than the street above.",
      "decision": null
    },
    {
      "title": "Paper moon",
      "loc": "studio",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "Yuna folds a paper moon into five rings. A brass counter has been set into the final layer."
        ],
        [
          "Yuna",
          "The moon isn't part of the sky. It belongs to the archive. These numbers are a checksum."
        ],
        [
          "You",
          "Why hide a password in a painting?"
        ],
        [
          "Yuna",
          "The maintenance system only audits things that look like records."
        ],
        [
          "Narrator",
          "Above the counter is a note: KEEP THE ORIGINAL."
        ]
      ],
      "clues": [
        "Rings: 2, 4, 6, 8, ?",
        "Each step adds the same amount.",
        "Do not count the paper cover."
      ],
      "puzzle": {
        "type": "code",
        "items": [],
        "answer": "10",
        "prompt": "Enter the missing checksum."
      },
      "reveal": "A slip drops from the model. It bears the seal of an old memory museum.",
      "decision": null
    },
    {
      "title": "The first real morning",
      "loc": "station",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "The platform lamps turn off one by one. The sky brightens briefly, then switches back to evening."
        ],
        [
          "Mio",
          "The train is a test. It needs a timeline that could happen outside the town."
        ],
        [
          "You",
          "Have you ever been outside the town?"
        ],
        [
          "Mio",
          "I remember buying a ticket. I don't remember leaving."
        ],
        [
          "Narrator",
          "The ticket machine displays four photographs out of order."
        ]
      ],
      "clues": [
        "The train arrives before the doors open. The doors open before they close.",
        "The doors close before departure.",
        "Each event occurs once."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Depart",
          "Close doors",
          "Arrive",
          "Open doors"
        ],
        "answer": [
          "Arrive",
          "Open doors",
          "Close doors",
          "Depart"
        ],
        "prompt": "Restore the railway timeline."
      },
      "reveal": "An empty train arrives. Its destination reads MUSEUM. Mio had believed it would take her home.",
      "decision": [
        "Let Mio keep the museum ticket",
        "Keep it in the evidence archive"
      ]
    },
    {
      "title": "The warning in the negative",
      "loc": "archive",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "Ren lays four negatives on the lightbox. One shows the town at noon, but the lanterns are strangely dim."
        ],
        [
          "Ren",
          "Three negatives match the reference strip. One was exposed after somebody replaced the sky."
        ],
        [
          "You",
          "How do we know which?"
        ],
        [
          "Ren",
          "Match the notch and serial number. Don't trust the scenery."
        ],
        [
          "Narrator",
          "A shadow crosses the lightbox. The photographs stay perfectly still."
        ]
      ],
      "clues": [
        "Reference: triangle notch, serial 27.",
        "A: triangle 27; B: square 27.",
        "C: triangle 27; D: triangle 27."
      ],
      "puzzle": {
        "type": "select",
        "items": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": "B",
        "prompt": "Identify the negative that breaks the reference."
      },
      "reveal": "The altered negative contains a message: THE ARCHIVE IS NOT THE WORLD.",
      "decision": null
    },
    {
      "title": "The missing beat",
      "loc": "radio",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "Sae has collected five tones from the maintenance radio. One has been replaced with silence."
        ],
        [
          "Sae",
          "The second half mirrors the first. You can listen to the tones or read the captions."
        ],
        [
          "You",
          "The fourth note should mirror the second."
        ],
        [
          "Sae",
          "Exactly. Put the missing tone back. Then we can hear the next message."
        ],
        [
          "Narrator",
          "The receiver's needle waits at the centre."
        ]
      ],
      "clues": [
        "Pattern: LOW, HIGH, MID, ?, LOW.",
        "The pattern is a palindrome.",
        "The missing tone mirrors the second."
      ],
      "puzzle": {
        "type": "tone",
        "items": [
          "Low",
          "Mid",
          "High"
        ],
        "answer": "High",
        "prompt": "Choose the missing tone."
      },
      "reveal": "The restored recording contains the keeper's request: don't let the names drift. Whoever made the loop knew it would fail.",
      "decision": null
    },
    {
      "title": "The restoration box",
      "loc": "studio",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "A small wooden box sits behind an easel. A painted seal covers the lock."
        ],
        [
          "Yuna",
          "This was the restoration cupboard. The seal uses the sum of its three colours."
        ],
        [
          "You",
          "Rose, ivory and ink?"
        ],
        [
          "Yuna",
          "Yes. Other colours are present, but they don't belong to the seal."
        ],
        [
          "Narrator",
          "A tiny light flickers beneath the wax."
        ]
      ],
      "clues": [
        "Rose = 4; ivory = 2; ink = 7.",
        "The instruction says SUM, not concatenate.",
        "Include all three colours."
      ],
      "puzzle": {
        "type": "code",
        "items": [],
        "answer": "13",
        "prompt": "Enter the sum of the three seal values."
      },
      "reveal": "The box contains the original museum catalogue. Every resident has an entry.",
      "decision": null
    },
    {
      "title": "The path through the roots",
      "loc": "garden",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "The roots of the cherry tree form a grid across the courtyard. Every crossing carries a number."
        ],
        [
          "Iori",
          "The old gardener marked the way to the service tunnel. Only the even-numbered stones are stable."
        ],
        [
          "You",
          "In which order?"
        ],
        [
          "Iori",
          "Smallest first. The odd stones lead back to the beginning."
        ],
        [
          "Narrator",
          "The gate pulses in time with the reflected moon."
        ]
      ],
      "clues": [
        "Use only even numbers.",
        "The order is smallest to largest.",
        "Do not repeat a stone."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "8",
          "3",
          "2",
          "9",
          "6",
          "4"
        ],
        "answer": [
          "2",
          "4",
          "6",
          "8"
        ],
        "prompt": "Trace the stable stepping stones."
      },
      "reveal": "Beneath the roots is a maintenance entrance. The handle carries the museum seal.",
      "decision": null
    },
    {
      "title": "The quiet visitor",
      "loc": "waiting",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "An empty coat now hangs above seat A. Nobody claims it."
        ],
        [
          "Mio",
          "The catalogue calls the fourth person the Keeper. Their entry was deliberately separated from ours."
        ],
        [
          "You",
          "What else is missing?"
        ],
        [
          "Mio",
          "Two records disagree. Identify the contradiction, but don't decide which is true."
        ],
        [
          "Narrator",
          "The coat's pockets contain no ticket."
        ]
      ],
      "clues": [
        "A: Keeper entered at 19:10.",
        "B: Keeper left at 19:12.",
        "C: Keeper never entered that evening.",
        "D: The door was open at 19:10."
      ],
      "puzzle": {
        "type": "pair",
        "items": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": [
          "A",
          "C"
        ],
        "prompt": "Select the two directly contradictory claims."
      },
      "reveal": "A compartment opens beneath seat A. The Keeper left a handwritten note: stop repeating when you can verify the originals.",
      "decision": [
        "Read the note to everyone",
        "Preserve the note before sharing"
      ]
    },
    {
      "title": "The artificial sky",
      "loc": "tower",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "The tower controls an artificial sky. Four switches sit beneath faded icons."
        ],
        [
          "Ren",
          "The archive has its own supply. We can stop the false sunset without destroying the records."
        ],
        [
          "You",
          "Which systems stay on?"
        ],
        [
          "Ren",
          "Keep the archive and emergency light. The loops can stop."
        ],
        [
          "Narrator",
          "The moon outside has a seam."
        ]
      ],
      "clues": [
        "Sky loop OFF.",
        "Clock loop OFF.",
        "Archive power and emergency light ON."
      ],
      "puzzle": {
        "type": "switches",
        "items": [
          "Sky loop",
          "Clock loop",
          "Archive power",
          "Emergency light"
        ],
        "answer": [
          "Archive power",
          "Emergency light"
        ],
        "prompt": "Select the systems that must remain ON."
      },
      "reveal": "The artificial sky fades. A real night sky appears behind it, full of unfamiliar stars.",
      "decision": null
    },
    {
      "title": "The catalogue of originals",
      "loc": "archive",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "The catalogue has been split across three shelves. Yuna recognizes the original handwriting."
        ],
        [
          "Yuna",
          "Each original has a round seal and an even serial. Copies may satisfy just one condition."
        ],
        [
          "You",
          "There are six pages."
        ],
        [
          "Yuna",
          "Select only the pages that satisfy both. We cannot afford to replace a real record with a convincing copy."
        ],
        [
          "Narrator",
          "Dust rises from the lightbox."
        ]
      ],
      "clues": [
        "A: round 12; B: square 14.",
        "C: round 17; D: round 18.",
        "E: square 20; F: round 22."
      ],
      "puzzle": {
        "type": "switches",
        "items": [
          "A",
          "B",
          "C",
          "D",
          "E",
          "F"
        ],
        "answer": [
          "A",
          "D",
          "F"
        ],
        "prompt": "Select every original page."
      },
      "reveal": "The originals describe a memorial museum built to preserve a disappearing town. The people here were reconstructed from fading records.",
      "decision": null
    },
    {
      "title": "The frequency of daylight",
      "loc": "radio",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "The radio picks up a broadcast from beyond the museum. A new calibration signal cuts through the static."
        ],
        [
          "Sae",
          "We need the lower carrier plus its offset. The old setting is wrong."
        ],
        [
          "You",
          "The carrier is ninety-one."
        ],
        [
          "Sae",
          "And the offset is plus seven. We can listen without erasing the old recordings."
        ],
        [
          "Narrator",
          "The lights dim while the receiver searches for a voice that isn't a copy."
        ]
      ],
      "clues": [
        "Lower carrier: 91 MHz.",
        "Offset: +7 MHz.",
        "Use addition."
      ],
      "puzzle": {
        "type": "dial",
        "items": [
          88,
          108
        ],
        "answer": 98,
        "prompt": "Tune to the outside signal."
      },
      "reveal": "A real weather report crackles through the speaker. Rain is forecast to end at dawn.",
      "decision": null
    },
    {
      "title": "The mirror ledger",
      "loc": "studio",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "A mirror above the sink shows a ledger that isn't on the table. Its reflection holds a word written backwards."
        ],
        [
          "Yuna",
          "The final permission phrase. The machine hides it from ordinary view."
        ],
        [
          "You",
          "Can you read it?"
        ],
        [
          "Yuna",
          "Only if I look away. Copy the letters in reverse order."
        ],
        [
          "Narrator",
          "The mirror fogs at its edges. The letters remain sharp."
        ]
      ],
      "clues": [
        "Reverse the order of the letters.",
        "The permission word has seven letters.",
        "Do not shift the alphabet."
      ],
      "puzzle": {
        "type": "code",
        "items": [],
        "answer": "RELEASE",
        "prompt": "Restore ESAELER."
      },
      "reveal": "The studio doors unlock without a key. Yuna closes the catalogue and looks toward the real sky.",
      "decision": null
    },
    {
      "title": "The cabinet of borrowed objects",
      "loc": "archive",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "The original catalogue has revealed a second register. It names objects instead of people. All five drawers have been left open, and every object is lying on a different shelf."
        ],
        [
          "Ren",
          "The museum's restore command depends on identifying these objects. If we assign them to the wrong owner, the records will look complete but still be false."
        ],
        [
          "You",
          "Why are the entries missing?"
        ],
        [
          "Ren",
          "I think the system tried to guess them from photographs. It kept getting the same two people mixed up. The original records use descriptions, not pictures."
        ],
        [
          "Sae",
          "The radio was mine. I can recognize a cracked frequency dial anywhere."
        ],
        [
          "Mio",
          "The station ticket belonged to me. But I don't remember owning anything else."
        ],
        [
          "Yuna",
          "My paintbrush has a blossom etched on the handle. Please don't call it a camera."
        ],
        [
          "Iori",
          "My notebook contains a map of the roots. Ren has the camera, so that should account for all five."
        ],
        [
          "Narrator",
          "You compare the object's descriptions against the catalogue. The machine waits for five distinct matches."
        ]
      ],
      "clues": [
        "The station ticket belongs to the archivist.",
        "The camera belongs to the photographer; the frequency dial belongs to the radio operator.",
        "The paintbrush belongs to the painter; the roots notebook belongs to the gardener."
      ],
      "puzzle": {
        "type": "match",
        "prompt": "Return each object to its verified owner.",
        "items": [
          "Mio",
          "Ren",
          "Sae",
          "Yuna",
          "Iori"
        ],
        "answer": [
          "Mio",
          "Ren",
          "Sae",
          "Yuna",
          "Iori"
        ],
        "rows": [
          "Station ticket",
          "Camera",
          "Radio",
          "Paintbrush",
          "Roots notebook"
        ]
      },
      "reveal": "The drawers close in order. The museum acknowledges five independent identities. Ren says the next records should now be easier to trust.",
      "decision": [
        "Invite everyone to check their own drawer",
        "Keep the drawers locked until the investigation ends"
      ],
      "decisionResult": [
        "Ren: Good. It should be their decision what gets preserved.",
        "Ren: I understand. We can open them once we know the originals are safe."
      ]
    },
    {
      "title": "The index with four missing digits",
      "loc": "archive",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "Behind the register is a filing index with four dark squares. Someone removed its digits, but the maintenance notes still describe the relationship between them."
        ],
        [
          "Yuna",
          "I think these are the numbers of the four catalogue pages that survived the first copying error."
        ],
        [
          "You",
          "Then the numbers should be unique."
        ],
        [
          "Yuna",
          "Yes. They describe a four-digit access code, not four page numbers. The old keeper wrote constraints to avoid leaving the code in a single record."
        ],
        [
          "Narrator",
          "The cabinet displays a tiny portrait of an unfamiliar person. It fades whenever you look directly at it."
        ],
        [
          "Yuna",
          "The keeper didn't want a portrait. They wanted the museum to preserve the town, not turn the keeper into another exhibit."
        ],
        [
          "You",
          "Let's leave the portrait alone and restore the code."
        ],
        [
          "Narrator",
          "You open the note and examine the four relationships."
        ]
      ],
      "clues": [
        "Four digits, all different. The first is twice the last.",
        "The second is one greater than the last.",
        "The third is the sum of the second and last. All four digits sum to 14."
      ],
      "puzzle": {
        "type": "code",
        "prompt": "Find the unique four-digit index code.",
        "items": [],
        "answer": "4352"
      },
      "reveal": "The code restores the keeper's original catalogue entry without inventing a name or portrait. The unfamiliar picture vanishes from the cabinet.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "When the lanterns go out",
      "loc": "tower",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "Nine lanterns have been connected to a square panel. When you touch one, the lantern beside it sometimes changes too."
        ],
        [
          "Ren",
          "This is an old test circuit. It's not broken. Each switch affects itself and its orthogonal neighbours."
        ],
        [
          "You",
          "We need every lantern off?"
        ],
        [
          "Ren",
          "Yes. The tower uses this test before enabling the outdoor light system."
        ],
        [
          "Sae",
          "If you get stuck, reset the panel. The records won't be affected."
        ],
        [
          "Narrator",
          "The panel glows in the dim tower. None of the switches make a sound."
        ],
        [
          "Ren",
          "The town used to be full of small noises. I forgot how much I missed that."
        ],
        [
          "Narrator",
          "A faint click comes from behind the last row of lanterns."
        ]
      ],
      "clues": [
        "Touching a lantern toggles it and each directly adjacent lantern: above, below, left and right.",
        "Diagonal neighbours never change.",
        "Turn every lantern off. Reset is always available."
      ],
      "puzzle": {
        "type": "lights",
        "prompt": "Extinguish the 3 × 3 lantern circuit.",
        "items": [],
        "answer": [
          0,
          4,
          8
        ],
        "size": 3,
        "initial": [
          1,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          1
        ]
      },
      "reveal": "All nine lamps fade. For the first time, the tower stops trying to recreate sunset. Through the window, the sky is a quiet dark blue.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "The false recollection",
      "loc": "waiting",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "Mio has been sitting beside the fourth chair. She has written four statements about the last evening before the loop began."
        ],
        [
          "Mio",
          "I can't tell which memories came from me and which came from the museum. I want to stop guessing."
        ],
        [
          "You",
          "We can compare them to the records."
        ],
        [
          "Mio",
          "I remember the Keeper leaving. I also remember them sitting here for every repeated evening. Those can't both be right."
        ],
        [
          "Ren",
          "The catalogue says the Keeper was outside the town before the simulation began. The archive hasn't recorded a return."
        ],
        [
          "Mio",
          "Then the memory of them sitting here must be something the loop added. I thought it was my own."
        ],
        [
          "You",
          "It doesn't mean your other memories are false."
        ],
        [
          "Narrator",
          "Mio folds the four statements into separate slips."
        ]
      ],
      "clues": [
        "A: Keeper was outside the museum when the loop began.",
        "B: The loop began after the museum was completed.",
        "C: Keeper remained physically inside throughout the loop.",
        "D: A blank chair was preserved in the waiting room."
      ],
      "puzzle": {
        "type": "pair",
        "prompt": "Choose the two mutually exclusive recollections.",
        "items": [
          "A",
          "B",
          "C",
          "D"
        ],
        "answer": [
          "A",
          "C"
        ]
      },
      "reveal": "Mio sets the false statement beside the original instead of throwing it away. Its label now reads: uncertain, not verified.",
      "decision": [
        "Keep both statements with their uncertainty labels",
        "Keep only the verified statement"
      ],
      "decisionResult": [
        "Mio: That feels right. A false memory can still tell us how the loop changed things.",
        "Mio: Then I won't mistake it for a fact again."
      ]
    },
    {
      "title": "The floor beneath the garden",
      "loc": "garden",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "The gardener leads you through a trapdoor beneath the tree. The old floor has four rows of numbered stone tiles."
        ],
        [
          "Iori",
          "The safe route is marked on a plan. The red tiles are unstable copies; they don't connect to the service corridor."
        ],
        [
          "You",
          "We need to cross from the first tile to the exit."
        ],
        [
          "Iori",
          "No diagonals. Every move is one step. If you return to an earlier tile, you have retraced the route and the lock won't accept it."
        ],
        [
          "Narrator",
          "The old plan has coordinates instead of arrows. A wet petal rests on the exit square."
        ],
        [
          "Iori",
          "I used to know every path in this garden. I never thought I would have to learn a path through its foundations."
        ],
        [
          "Narrator",
          "You kneel beside the panel and trace the route without stepping onto the stone."
        ]
      ],
      "clues": [
        "Start at A1 and finish at D4. Move one tile horizontally or vertically.",
        "Blocked tiles: B1, B2, C3, D2.",
        "Use the shortest valid route without revisiting a tile."
      ],
      "puzzle": {
        "type": "path",
        "prompt": "Trace the shortest stable route.",
        "items": [],
        "answer": null,
        "size": 4,
        "start": 0,
        "end": 15,
        "blocked": [
          1,
          5,
          10,
          7
        ],
        "solution": [
          0,
          4,
          8,
          12,
          13,
          14,
          15
        ],
        "minLength": 7
      },
      "reveal": "The service lock opens. Iori marks the verified route on the roots notebook so nobody has to solve it a second time.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "The second hand",
      "loc": "tower",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "At the bottom of the clock mechanism is a brass disc engraved with three hours. The time on the disc isn't the time on the tower."
        ],
        [
          "Ren",
          "It's the restore point. We need the minute when the museum first stopped collecting new records."
        ],
        [
          "You",
          "The log has three related times."
        ],
        [
          "Ren",
          "The first entry is 18:46. The second is nine minutes later. The restore point is seventeen minutes after the second."
        ],
        [
          "Sae",
          "The hour changes in the middle. Don't enter sixty-two minutes."
        ],
        [
          "Narrator",
          "The clock ticks once. A photograph slips through a gap in the mechanism."
        ],
        [
          "Ren",
          "I can't remember when I first noticed that the minutes were repeating. Maybe the archive can tell me."
        ],
        [
          "Narrator",
          "You examine the entries and enter the restore point in twenty-four-hour time."
        ]
      ],
      "clues": [
        "First entry: 18:46.",
        "Second entry: 9 minutes after the first.",
        "Restore point: 17 minutes after the second."
      ],
      "puzzle": {
        "type": "code",
        "prompt": "Enter the restore time (HHMM).",
        "items": [],
        "answer": "1912"
      },
      "reveal": "The restore point is accepted. The original clock record is labelled 19:12, two minutes before the station began repeating.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "Four photographs of the same evening",
      "loc": "archive",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "Four negatives lie on a table beneath the newly restored clock. Their timestamps were detached from the images."
        ],
        [
          "Ren",
          "I can reconstruct them from the order of events. The gate opened, the radio began, the gallery closed, and the lanterns went out."
        ],
        [
          "You",
          "All four events have different times."
        ],
        [
          "Ren",
          "Yes. The gap between the gate and radio is five minutes. The gallery closed after the radio but before the lanterns."
        ],
        [
          "Yuna",
          "I remember closing the gallery. I can verify that it was before the lights went out."
        ],
        [
          "Mio",
          "I opened the gate. I had to wait until the train pulled in."
        ],
        [
          "Narrator",
          "The negatives have small initials where the time labels used to be."
        ],
        [
          "Narrator",
          "You sort the four times on the back of the catalogue."
        ]
      ],
      "clues": [
        "Available times: 18:50, 18:55, 19:02, 19:08.",
        "Gate opened first; radio began five minutes after the gate.",
        "Gallery closed before the lanterns went out and after the radio began."
      ],
      "puzzle": {
        "type": "match",
        "prompt": "Match the four events to their timestamps.",
        "items": [
          "18:50",
          "18:55",
          "19:02",
          "19:08"
        ],
        "answer": [
          "18:50",
          "18:55",
          "19:02",
          "19:08"
        ],
        "rows": [
          "Gate opened",
          "Radio began",
          "Gallery closed",
          "Lanterns went out"
        ]
      },
      "reveal": "The negatives regain their labels. Ren places them in a single envelope marked ORIGINAL EVENING.",
      "decision": [
        "Let Ren keep the photographs",
        "Put the negatives in the public catalogue"
      ],
      "decisionResult": [
        "Ren: I'll make sure the labels never change again.",
        "Ren: I suppose a record is only useful if people can see it."
      ]
    },
    {
      "title": "A checksum for the garden",
      "loc": "garden",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "The roots notebook includes six tags. Some are originals and the rest were made during the loop."
        ],
        [
          "Iori",
          "The keeper used two conditions: the number must be divisible by three, and its two digits must add to six."
        ],
        [
          "You",
          "A simple checksum."
        ],
        [
          "Iori",
          "Simple enough for someone maintaining a garden. Not simple enough for the old system, apparently. It kept preserving the wrong tags."
        ],
        [
          "Narrator",
          "The copied tags look newer than the originals. You don't trust the shine."
        ],
        [
          "Iori",
          "We could guess from the material, but the notes are more reliable."
        ],
        [
          "Narrator",
          "You place the six tags in front of the lock."
        ]
      ],
      "clues": [
        "Tag numbers: 12, 15, 24, 30, 33, 42.",
        "Select only numbers divisible by 3.",
        "Their decimal digits must add to 6."
      ],
      "puzzle": {
        "type": "switches",
        "prompt": "Select the original tag numbers.",
        "items": [
          "12",
          "15",
          "24",
          "30",
          "33",
          "42"
        ],
        "answer": [
          "15",
          "24",
          "33",
          "42"
        ]
      },
      "reveal": "The garden record is restored. Iori turns the new tags face down, leaving the originals visible.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "The order of colours",
      "loc": "studio",
      "speaker": "Yuna",
      "dialogue": [
        [
          "Narrator",
          "Six coloured tiles surround a frame. The painting underneath is intact, but its colour registration has been erased."
        ],
        [
          "Yuna",
          "I made a chart when we restored the lantern glass. It tells us the order without listing every colour directly."
        ],
        [
          "You",
          "Which tiles are first and last?"
        ],
        [
          "Yuna",
          "Ivory begins and ink ends. The four middle tiles have to satisfy the order in the chart."
        ],
        [
          "Sae",
          "The radio once described the same colours. I thought it was a signal, not a paint recipe."
        ],
        [
          "Yuna",
          "Maybe it was both. The keeper liked making backup records in unlikely places."
        ],
        [
          "Narrator",
          "You move the tiles around the empty border of the frame."
        ],
        [
          "Yuna",
          "I want to see the original colour of the town again. Not the copied sunset."
        ]
      ],
      "clues": [
        "Ivory is first and Ink is last.",
        "Rose is immediately after Ivory. Lilac is immediately before Ink.",
        "Amber comes before Jade."
      ],
      "puzzle": {
        "type": "sequence",
        "prompt": "Restore the unique colour registration order.",
        "items": [
          "Ink",
          "Jade",
          "Ivory",
          "Lilac",
          "Rose",
          "Amber"
        ],
        "answer": [
          "Ivory",
          "Rose",
          "Amber",
          "Jade",
          "Lilac",
          "Ink"
        ]
      },
      "reveal": "The frame lights up in its original colours. Yuna compares them with the lanterns outside and smiles.",
      "decision": [
        "Help Yuna paint the changing sky",
        "Keep the restored palette in the archive"
      ],
      "decisionResult": [
        "Yuna: Then we can paint something the museum hasn't copied yet.",
        "Yuna: Good. The next painter can start from the real colours."
      ]
    },
    {
      "title": "A note hidden in the broadcast",
      "loc": "radio",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "Sae has found a recording containing five syllables separated by pauses. The archive labels them as letters."
        ],
        [
          "Sae",
          "This is different from the offset we used before. The keeper wrote a note about shifting two places, not one."
        ],
        [
          "You",
          "What's the encoded word?"
        ],
        [
          "Sae",
          "VTWUV. The numbers on the dial match the letters if we shift backward by two."
        ],
        [
          "You",
          "The recording probably isn't a password. It may be an instruction."
        ],
        [
          "Sae",
          "The keeper didn't trust the museum's automatic classifications. They left notes for the people maintaining it."
        ],
        [
          "Narrator",
          "A distant voice repeats the letters slowly, as if expecting someone to write them down."
        ],
        [
          "Sae",
          "Let's restore the note. No guesses."
        ]
      ],
      "clues": [
        "Ciphertext: VTWUV.",
        "Each encoded letter is shifted forward by two from the original.",
        "Reverse the shift; V becomes T, T becomes R."
      ],
      "puzzle": {
        "type": "code",
        "prompt": "Decode the five-letter note.",
        "items": [],
        "answer": "TRUST"
      },
      "reveal": "The note reads TRUST. A second line appears: trust a verified record, and allow uncertainty where no record exists.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "The switches of the original evening",
      "loc": "control",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "The service corridor ends at another grid, this time four rows and four columns. Every lamp indicates a copied event that must be disabled."
        ],
        [
          "Iori",
          "The old test circuit works like the one in the tower, but it has sixteen lamps. It is designed to be solved without touching the live archive."
        ],
        [
          "Ren",
          "We can compare the circuit before and after. Every action is reversible."
        ],
        [
          "You",
          "And we need every lamp off."
        ],
        [
          "Iori",
          "Exactly. If the pattern becomes too complicated, reset it. There is no time limit."
        ],
        [
          "Sae",
          "The real weather broadcast is still playing. The museum cannot change it now."
        ],
        [
          "Narrator",
          "A quiet light flickers on the backup panel. The original records remain protected."
        ],
        [
          "Narrator",
          "You focus on the lamps instead of the countdown that the old system keeps trying to display."
        ]
      ],
      "clues": [
        "Each tile toggles itself and its orthogonal neighbours.",
        "Goal: all sixteen lights off. The original archive is separate.",
        "Every move is reversible; you can reset the panel at any time."
      ],
      "puzzle": {
        "type": "lights",
        "prompt": "Resolve the 4 × 4 copy circuit.",
        "items": [],
        "answer": [
          0,
          5,
          9,
          15
        ],
        "size": 4,
        "initial": [
          1,
          0,
          0,
          0,
          0,
          0,
          1,
          0,
          1,
          0,
          1,
          1,
          0,
          1,
          1,
          1
        ]
      },
      "reveal": "The copied-event panel is cleared. The engine is no longer able to overwrite the original records.",
      "decision": null,
      "decisionResult": null
    },
    {
      "title": "The empty place in the catalogue",
      "loc": "waiting",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "You return to the fourth chair. The museum's records are nearly complete, but the catalogue still has one blank entry."
        ],
        [
          "Mio",
          "It keeps asking us to name the person who sat there. Every time we leave it blank, the system marks the catalogue as incomplete."
        ],
        [
          "You",
          "The Keeper was outside the loop. We don't have a verified name."
        ],
        [
          "Mio",
          "Then an incomplete catalogue is the correct catalogue."
        ],
        [
          "Ren",
          "The camera can't produce a photograph of someone who wasn't there."
        ],
        [
          "Sae",
          "The radio can't record a voice that never spoke."
        ],
        [
          "Yuna",
          "And I can't paint a portrait of a person I don't remember."
        ],
        [
          "Iori",
          "The garden doesn't need a label on every empty stone."
        ],
        [
          "Mio",
          "So we should mark the entry as unknown. Not erase it, and not invent an answer."
        ],
        [
          "Narrator",
          "The terminal displays three possible labels. One would make the catalogue look complete. Another would destroy the uncertainty record."
        ]
      ],
      "clues": [
        "The Keeper's identity is not verified.",
        "The catalogue must preserve the fact that the entry is uncertain.",
        "Never replace an unknown fact with an invented one."
      ],
      "puzzle": {
        "type": "select",
        "prompt": "Choose the honest catalogue label.",
        "items": [
          "Assign a guessed name",
          "Unknown — original record unavailable",
          "Delete the entry"
        ],
        "answer": "Unknown — original record unavailable"
      },
      "reveal": "The catalogue accepts its first intentionally unresolved entry. The fourth chair no longer appears on the error list.",
      "decision": [
        "Leave the chair as it is",
        "Move the empty chair into the archive"
      ],
      "decisionResult": [
        "Mio: Let it stay. An empty place can be part of the real story.",
        "Mio: Then it can be remembered without pretending someone is there."
      ]
    },
    {
      "title": "The memory engine",
      "loc": "control",
      "speaker": "Iori",
      "dialogue": [
        [
          "Narrator",
          "A service corridor leads to a circular room beneath the station. Five labelled cables connect the engine to the museum."
        ],
        [
          "Iori",
          "It copies records and then overwrites them. Every repeated day changes something."
        ],
        [
          "You",
          "What happens if we stop it?"
        ],
        [
          "Iori",
          "We keep the archive and backup. Stop the loop and overwriter, not the preservation systems."
        ],
        [
          "Narrator",
          "The engine hums in a rhythm you recognize."
        ]
      ],
      "clues": [
        "Keep original archive ON.",
        "Keep backup and emergency lights ON.",
        "Disable loop and overwrite."
      ],
      "puzzle": {
        "type": "switches",
        "items": [
          "Archive",
          "Loop",
          "Backup",
          "Overwrite",
          "Emergency lights"
        ],
        "answer": [
          "Archive",
          "Backup",
          "Emergency lights"
        ],
        "prompt": "Select the systems that should stay active."
      },
      "reveal": "The engine enters maintenance mode. The loop is stopped, but the final control remains locked.",
      "decision": null
    },
    {
      "title": "The missing keeper",
      "loc": "control",
      "speaker": "Ren",
      "dialogue": [
        [
          "Narrator",
          "The terminal requests the Keeper's signature. The original catalogue has four verification stamps instead of a name."
        ],
        [
          "Ren",
          "The Keeper made the first copies and left before the loop began."
        ],
        [
          "You",
          "Then the missing seat wasn't ours to fill."
        ],
        [
          "Ren",
          "Exactly. Reconstruct the verified signature without inventing a person."
        ],
        [
          "Narrator",
          "The panel reads VERIFY, DO NOT SUBSTITUTE."
        ]
      ],
      "clues": [
        "Moon is first.",
        "Key follows Moon; Blossom follows Key.",
        "Star is last."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "Star",
          "Key",
          "Moon",
          "Blossom"
        ],
        "answer": [
          "Moon",
          "Key",
          "Blossom",
          "Star"
        ],
        "prompt": "Reconstruct the stamp sequence."
      },
      "reveal": "The Keeper's message appears: preserve what was real; let what is living change.",
      "decision": null
    },
    {
      "title": "A museum of possibilities",
      "loc": "control",
      "speaker": "Sae",
      "dialogue": [
        [
          "Narrator",
          "Three possible futures appear on the control screen. Each depicts a different version of tomorrow."
        ],
        [
          "Sae",
          "We can keep the records and release the people, or restart the loop."
        ],
        [
          "You",
          "Which future protects both?"
        ],
        [
          "Sae",
          "Only one keeps the originals intact and allows people to change."
        ],
        [
          "Narrator",
          "For once, the outside weather report is different from the last time it played."
        ]
      ],
      "clues": [
        "A: archive intact, people reset every day.",
        "B: people released, original archive deleted.",
        "C: archive intact, people free to change."
      ],
      "puzzle": {
        "type": "select",
        "items": [
          "A",
          "B",
          "C"
        ],
        "answer": "C",
        "prompt": "Choose the configuration protecting both goals."
      },
      "reveal": "The panel accepts the third configuration. A final key appears beside the ticket machine.",
      "decision": null
    },
    {
      "title": "The last archive",
      "loc": "station",
      "speaker": "Mio",
      "dialogue": [
        [
          "Narrator",
          "You return to the station. Ren, Sae, Yuna and Iori wait beside the gate. The rain is thinner."
        ],
        [
          "Mio",
          "I thought the train would take us somewhere else. Maybe it only needed to arrive."
        ],
        [
          "You",
          "The archive can survive without repeating the day."
        ],
        [
          "Mio",
          "Put the final seal in the machine. First the original, then change, then release. The morning comes last."
        ],
        [
          "Narrator",
          "Beyond the gate the eastern sky is beginning to brighten."
        ]
      ],
      "clues": [
        "Preserve the ORIGINAL records first.",
        "Allow CHANGE before RELEASE.",
        "DAWN comes last."
      ],
      "puzzle": {
        "type": "sequence",
        "items": [
          "DAWN",
          "RELEASE",
          "ORIGINAL",
          "CHANGE"
        ],
        "answer": [
          "ORIGINAL",
          "CHANGE",
          "RELEASE",
          "DAWN"
        ],
        "prompt": "Arrange the four words as the final instruction."
      },
      "reveal": "The gate opens. No announcement plays. Mio says, \"Whatever happens next, it won't be another copy.\"",
      "decision": null
    }
  ]
};
