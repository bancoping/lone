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
