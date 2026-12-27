import type {
  ChangeEventHandler,
  InputHTMLAttributes,
} from "react";

type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "onChange" | "type" | "value"
> & {
  id: string;
  label: string;
  type: "email" | "password" | "text";
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
};

export default function Input({
  id,
  label,
  type,
  value,
  onChange,
  ...inputProps
}: InputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
    </div>
  );
}
