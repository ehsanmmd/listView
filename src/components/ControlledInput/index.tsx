import { Controller, type Control, type FieldValues } from "react-hook-form";
import Input from "../Input";

interface Props {
  control: Control<FieldValues>;
  name: string;
  placeholder: string;
}

const ControlledInput = ({ control, name, placeholder }: Props) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <>
          <Input
            type="text"
            placeholder={placeholder}
            value={field.value}
            onChange={field.onChange}
            error={error?.message ?? ""}
          />
          {error?.message && <p className="text-red-500 text-sm">{error.message}</p>}
        </>
      )}
    />
  );
};

export default ControlledInput;
