type UserCardProps = {
  wealth: string;
  money: number;
  doHave: boolean;
};

function Value({ wealth, money, doHave }: UserCardProps) {
  return (
    <>
      <div>
        {wealth} - {money} - {doHave}
      </div>
    </>
  );
}
export default Value;
