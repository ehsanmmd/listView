import { Controller, type Control, type FieldValues } from "react-hook-form";

interface Props {
  control: Control<FieldValues>;
  name: string;
  placeholder: string;
}

const ControlledTextArea = ({ control, name, placeholder }: Props) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <>
          <textarea
            placeholder={placeholder}
            value={field.value}
            onChange={field.onChange}
            className="p-2 rounded-lg border border-gray-400 bg-gray-100 hover:bg-gray-200 transition-all duration-300 text-gray-700"
            rows={10}
          />
          {error?.message && (
            <p className="text-red-500 text-sm">{error.message}</p>
          )}
        </>
      )}
    />
  );
};

export default ControlledTextArea;
