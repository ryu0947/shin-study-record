import type { ChangeEvent } from "react";

type Props = {
  contents: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const InputContents = ({ contents, onChange }: Props) => (
  <div>
    <label htmlFor="contents">
      学習内容：
      <input type="text" value={contents} id="contents" onChange={onChange} />
    </label>
  </div>
);
