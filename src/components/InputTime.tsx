import type { ChangeEvent } from "react";

type Props = {
  time: number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const InputTime = ({ time, onChange }: Props) => (
  <div>
    <label htmlFor="time">
      学習時間：
      <input type="number" id="time" min="0" value={time} onChange={onChange} />
      時間
    </label>
  </div>
);
