interface Props {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error: string;
}

const Input = ({ type, placeholder, value, onChange, error }: Props) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="p-2 rounded-lg border border-gray-400 bg-gray-100 hover:bg-gray-200 transition-all duration-300 text-gray-700"
    />
  );
};

export default Input;
