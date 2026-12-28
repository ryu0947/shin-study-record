type Props = {
  contents: string;
  time: number;
};

export const DisplayRecords = ({ contents, time }: Props) => (
  <>
    <p>入力されている学習内容：{contents}</p>
    <p>入力されている学習時間：{time}時間</p>
  </>
);
