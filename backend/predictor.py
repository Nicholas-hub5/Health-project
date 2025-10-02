# predictor.py
# Simple conservative fertility window predictor.
from datetime import date, timedelta
import statistics

def predict_fertile_window(cycle_history, bbt_entries=None, lh_entries=None):
    if not cycle_history:
        return {"error":"insufficient data"}
    avg_cycle = int(round(statistics.mean(cycle_history)))
    sd = statistics.pstdev(cycle_history) if len(cycle_history)>1 else 0
    luteal = 14
    predicted_next_period = date.today() + timedelta(days=avg_cycle)
    predicted_ovulation = predicted_next_period - timedelta(days=luteal)
    fertile_start = predicted_ovulation - timedelta(days=5)
    fertile_end = predicted_ovulation
    confidence = 0.5
    if sd < 2:
        confidence += 0.2
    if bbt_entries:
        temps = sorted([(d,t) for d,t in bbt_entries.items()])
        if len(temps) >= 3:
            last_three = [t for d,t in temps[-3:]]
            if last_three[-1] > last_three[0] and (last_three[-1] - last_three[0]) > 0.2:
                confidence += 0.15
    if lh_entries and any(v for v in lh_entries.values()):
        confidence += 0.15
    if confidence > 0.95:
        confidence = 0.95
    return {
        "predicted_ovulation": predicted_ovulation.isoformat(),
        "fertile_window_start": fertile_start.isoformat(),
        "fertile_window_end": fertile_end.isoformat(),
        "confidence": round(confidence,2),
        "assumptions": {
            "avg_cycle": avg_cycle,
            "sd_cycle": round(sd,2),
            "luteal_phase": luteal
        }
    }

if __name__ == '__main__':
    print(predict_fertile_window([28,29,27,28], bbt_entries={"2025-09-26":36.4, "2025-09-27":36.5, "2025-09-28":36.7}, lh_entries={"2025-09-27":False}))
