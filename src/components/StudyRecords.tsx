import { Loading } from "./Loading";
import { DeleteButton } from "./DeleteButton";
import type { Record } from "../domain/record";

type Props = {
  loading: boolean;
  fetchErrorMessage: string;
  hasInputError: boolean;
  records: Record[];
  totalTime: number;
  onDelete: (id: string) => void;
};

export const StudyRecords = ({
  loading,
  fetchErrorMessage,
  hasInputError,
  records,
  totalTime,
  onDelete,
}: Props) => {
  return (
    <>
      {loading && <Loading />}
      {<p>{fetchErrorMessage}</p>}
      {hasInputError && <p style={{ color: "red" }}>未入力の項目があります</p>}
      <ul>
        {records.map((record) => (
          <li key={record.id}>
            {record.contents}：{record.time}時間
            <DeleteButton id={record.id} onDelete={onDelete} />
          </li>
        ))}
      </ul>
      <p>合計時間：{totalTime}/1000（h）</p>
    </>
  );
};
