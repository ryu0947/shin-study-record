type Props = {
  contents: string;
  time: number;
  onAdd: (contents: string, time: number) => void;
};

export const AddButton = ({ contents, time, onAdd }: Props) => (
  <div>
    <button type="button" onClick={() => onAdd(contents, time)}>
      登録
    </button>
  </div>
);
