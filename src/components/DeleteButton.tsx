type Props = {
  id: string;
  onDelete: (id: string) => void;
};

export const DeleteButton = ({ id, onDelete }: Props) => {
  return (
    <button
      type="button"
      onClick={() => onDelete(id)}
      style={{ marginLeft: "10px" }}
    >
      削除
    </button>
  );
};
