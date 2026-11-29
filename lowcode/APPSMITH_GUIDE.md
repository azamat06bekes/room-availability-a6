# Low-code build in Appsmith (free cloud plan) - about 12 minutes
1. Create app "Room Availability Low-Code". Page1: delete the default widgets.
2. Add widgets (names matter):
   - Select  -> name `Select_room`, Options: [{"label":"R101","value":"R101"},{"label":"R102","value":"R102"},{"label":"R201","value":"R201"}]
   - Input   -> name `Input_start`, Data type Text, label "Start (minutes after midnight)"
   - Input   -> name `Input_end`, Data type Text, label "End (minutes after midnight)"
   - Button  -> name `Button_check`, label "Check", onClick: `{{JSObject1.run()}}`
   - Text    -> name `Text_result`, Text: `{{appsmith.store.res ? appsmith.store.res.status.toUpperCase() + " - " + appsmith.store.res.message : ""}}`
3. JS Objects -> New JS Object (`JSObject1`), paste:

export default {
  rooms: {
    R101: { blocked: false, bookings: [[600, 660], [720, 780]] },
    R102: { blocked: true, bookings: [] },
    R201: { blocked: false, bookings: [] }
  },
  parse(v) {
    const t = String(v ?? "").trim();
    if (t === "") return null;
    return /^-?\d+$/.test(t) ? Number(t) : NaN;
  },
  check(roomId, a, b) {
    if (!Object.prototype.hasOwnProperty.call(this.rooms, roomId)) return { status: "error", message: "Unknown room." };
    const room = this.rooms[roomId];
    const s = this.parse(a), e = this.parse(b);
    if (s === null || e === null) return { status: "invalid", message: "Start and end are required." };
    if (!Number.isInteger(s) || !Number.isInteger(e)) return { status: "invalid", message: "Time must be a whole number of minutes." };
    if (s < 0 || e > 1440) return { status: "invalid", message: "Time must be between 0 and 1440." };
    if (s >= e) return { status: "invalid", message: "Start must be before end." };
    if (e - s > 120) return { status: "invalid", message: "Maximum duration is 120 minutes." };
    if (room.blocked) return { status: "unavailable", message: "Room is blocked." };
    const clash = room.bookings.find(([x, y]) => s < y && e > x);
    if (clash) return { status: "unavailable", message: "Overlaps booking " + clash[0] + "-" + clash[1] + "." };
    return { status: "available", message: "Room is available." };
  },
  run() {
    return storeValue("res", this.check(Select_room.selectedOptionValue, Input_start.text, Input_end.text));
  }
}

4. Click Check for each case T01-T13 (see report table), write what Text_result shows.
   T14: click Check twice with the same input -> same text. T15/T16: not applicable to Appsmith (text widget), say so.
5. Screenshots: (a) widget layout, (b) JS Object, (c) 2-3 results (T02, T09, T13).
6. Time yourself: setup / build / debugging / testing -> fill the yellow fields in the report.
Label honestly: Appsmith runs the logic in browser JS, so the rules are the SAME code as code-based (low-code here = visual UI + JS expression), no real DB.
