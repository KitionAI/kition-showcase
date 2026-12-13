# Move the sun in Kition Slide

**[Download the editable poster (.pptx)](https://raw.githubusercontent.com/KitionAI/kition-showcase/main/media/big-sur/Big-Sur.pptx)** · [Get the poster, commands, object readings and instructions (.zip)](https://raw.githubusercontent.com/KitionAI/kition-showcase/main/media/big-sur/Big-Sur-evidence.zip)

The sun in *Big Sur* started as a blue circle on a blank slide. An AI agent wrote a script that turned the circle orange and drew a coastline around it. You can still grab that same circle.

![A blue circle selected on a blank slide, then the same circle selected as the orange sun behind the hills in Big Sur.](images/circle-to-sun.png)

**Try it.** Open a copy of the PPTX in Kition Slide. Drag the orange part of the sun up until the whole circle clears the ridge. Try moving a single pine or editing the title, then save and reopen your copy.

## How do we know it’s the same circle?

[The four readings from Slide](object-readings.json) show the same object ID when the circle was blue, when it became the sun, after the drag and after reopening the file. In the film, the drag moved the top of the circle from 52 to 158 points. Slide read back 158 points on reopening.

## How the agent drew the coast

[The 35 drawing calls](drawing-commands.json) start with a circle already on the slide. The first three calls change its fill, set the sky and position the sun. Then 32 calls to `drawing.insert` add the rest of the poster.

The script calculated the outlines and passed them to Slide in `geometry.paths`. Each of the 13 pines gets its own shape. On the water, 195 ripples and glints share just four shapes. That choice lets you move one tree or a whole streak of light.

The agent wrote the script before filming. A browser script performed the pointer gestures in Kition Slide, and we edited the footage for timing. The JSON records the drawing calls and their parameters. Replaying them requires the starting circle and its ID. Setup, queries, pointer gestures and saving are separate.

## What happens if you move the sun sideways?

![On the left the sun has moved right while the reflection stays put. On the right two highlight shapes have moved to line up with the sun.](images/reflection.png)

We tried this on a copy. Dragging the sun 119 points to the right left its reflection behind. The script read the distance from the edit and used two more `drawing.transform` calls to shift the highlights by exactly that amount. The other 31 objects kept their positions and sizes during the correction.

You can check both steps under `separate_experiment_on_a_copy` in [the readings](object-readings.json). The downloadable poster shows the end of the film, before this experiment.

## Check the PPTX yourself

![The saved one-slide Big Sur poster open in Kition Slide, with the sun behind the ridge and the reflection directly below it.](images/reopened.png)

Open a copy of the PPTX as a ZIP archive and inspect `ppt/slides/slide1.xml`. You’ll find **33 shapes and zero pictures**. Search for `Oval 1`, the only ellipse. Its `a16:creationId` contains the same 32 hexadecimal digits as the circle in the very first drawing call.

| Where to look | ID |
| --- | --- |
| PPTX, `Oval 1` | `{01A26CB1-C875-7198-8369-DD68374D37D2}` |
| First drawing call and all four readings | `shape:01a26cb1c87571988369dd68374d37d2` |

<details>
<summary>Verify the circle ID and count the shapes with Python 3</summary>

Extract the [ZIP](https://raw.githubusercontent.com/KitionAI/kition-showcase/main/media/big-sur/Big-Sur-evidence.zip) and run this in the folder containing the PPTX and both JSON files.

```sh
python3 - <<'PY'
import json
from hashlib import sha256
from pathlib import Path
from uuid import UUID
from zipfile import ZipFile
from xml.etree import ElementTree as ET

calls = json.loads(Path("drawing-commands.json").read_bytes())
record = json.loads(Path("object-readings.json").read_bytes())
poster = Path("Big-Sur.pptx")
assert sha256(poster.read_bytes()).hexdigest() == record["pptx_sha256"]
with ZipFile(poster) as deck:
    slide = ET.fromstring(deck.read("ppt/slides/slide1.xml"))

ns = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "a16": "http://schemas.microsoft.com/office/drawing/2014/main",
}
shapes = slide.findall(".//p:sp", ns)
sun, = [s for s in shapes if s.find('.//a:prstGeom[@prst="ellipse"]', ns) is not None]
guid = sun.find(".//a16:creationId", ns).get("id")
sun_id = "shape:" + UUID(guid).hex
assert calls[0]["params"]["ids"] == [sun_id]
assert [r["id"] for r in record["circle_readings"]] == [sun_id] * 4
print("Matching circle ID", sun_id)
print("Shapes", len(shapes))
print("Pictures", len(slide.findall(".//p:pic", ns)))
print("Custom geometries", len(slide.findall(".//a:custGeom", ns)))
print("Path points", len(slide.findall(".//a:custGeom//a:pt", ns)))
PY
```

The original file gives 33 shapes, 0 pictures, 29 custom geometries and 4,159 path points. Its SHA-256 digest is in [object-readings.json](object-readings.json).

</details>
