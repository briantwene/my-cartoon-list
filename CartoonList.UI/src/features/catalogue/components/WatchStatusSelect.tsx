import type { WatchStatus } from "../../watchlist/watchlist.types";
import { watchStatusLabels } from "../../watchlist/WatchStatusLabels";

type WatchStatusSelectProps = {
  defaultValue?: WatchStatus;
};

function WatchStatusSelect({ defaultValue }: WatchStatusSelectProps) {
  return (
    <select
      name="status"
      id="status"
      defaultValue={defaultValue ?? "PlanToWatch"}
      className="select w-full"
    >
      {Object.entries(watchStatusLabels).map(([status, label]) => (
        <option key={status} value={status}>
          {label}
        </option>
      ))}
    </select>
  );
}

export default WatchStatusSelect;
