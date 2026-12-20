type InputProps = {
  inputValue: string;

  handleChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;

  handleAdd: () => void;
};

export default function InputSection({
  inputValue,
  handleChange,
  handleAdd,
}: InputProps) {
  return (
    <div className="inputSection">
      <input
        type="text"
        placeholder="Enter Todo"
        value={inputValue}
        onChange={handleChange}
      />

      <button onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}